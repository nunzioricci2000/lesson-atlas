#!/bin/sh
# Install the tagged Lesson Atlas wheel into an isolated environment for this user.
set -eu

main() {
    wheel=${LESSON_ATLAS_WHEEL:-https://github.com/nunzioricci2000/lesson-atlas/releases/download/v1.0.0/lesson_atlas-1.0.0-py3-none-any.whl}
    uv_version=0.13.10
    uv_dir="${XDG_DATA_HOME:-$HOME/.local/share}/lesson-atlas/bootstrap/uv-$uv_version"

    if command -v uv >/dev/null 2>&1 && uv --version >/dev/null 2>&1; then
        uv_bin=uv
    else
        uv_bin="$uv_dir/uv"
        if [ ! -x "$uv_bin" ]; then
            work=$(mktemp -d "${TMPDIR:-/tmp}/lesson-atlas-install.XXXXXXXX")
            trap 'rm -f "$work/install.sh"; rmdir "$work"' EXIT
            trap 'exit 1' HUP INT TERM
            curl --proto '=https' --tlsv1.2 --fail --location --silent --show-error \
                --retry 2 --output "$work/install.sh" "https://astral.sh/uv/$uv_version/install.sh"
            UV_UNMANAGED_INSTALL="$uv_dir" sh "$work/install.sh"
        fi
    fi

    "$uv_bin" tool install --upgrade --python '>=3.10' "$wheel"
    bin_dir=$("$uv_bin" tool dir --bin)
    case ":$PATH:" in
        *":$bin_dir:"*) ;;
        *) "$uv_bin" tool update-shell || printf '%s\n' 'Add the executable directory below to your PATH to use the short command.' >&2 ;;
    esac
    printf '\n%s\n%s\n' 'Installed. Open a new terminal and run: lesson-atlas' "$bin_dir/lesson-atlas"
}

main "$@"
