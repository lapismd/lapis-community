# Registry fixture patch installation boundary

The clean fixture build fails in frozen pnpm install because its dependency layer
copies the patch-bearing manifest/workspace/lock but not `patches/`. The original
command is `docker build --file deploy/fixture.Dockerfile --target build
--build-context design-core-packages=/Users/stevejuma/code/lapismd/design-core/.local/packages
--tag lapis-community-fixture:patch-probe .` (one failed build). The source also
requires an obsolete sibling archive context and enables its optional local
package-substitution hook.

The fixture now copies the exact patch inputs before install, ignores local
hooks and uses the frozen released registry graph. Its Compose build no longer
requires a Design Core archive context. Neither the patch bytes nor public
package resolution policy is relaxed. Final image and source qualification is
pending; the separate removed-WalGit integration remains unqualified.

The repaired frozen install succeeds, then the default V8 heap aborts at about
1.45 GiB during the client build. The Docker VM provides about 2.84 GiB. Apply
a build-command-only 2 GiB heap budget; runtime defaults and Docker VM settings
remain unchanged. The exact build is rerun without changing build assertions.

The exact repaired image build succeeds with production package build and
publint, producing local image sha256:84762ec3c8256d5143f16ea3513a6da37c5aa8ba3d3d03d8a9acc065526c4e81.
Frozen Design Core 0.16.0 and the installed Bits UI 2.20.2 patch identity are
verified inside it; the first metadata probe used a noncanonical pnpm symlink
path and was corrected without changing installed bytes. All nine in-memory
relay protocol/fault cases pass inside the image. The eight source specification
lanes also pass. No image is published and no production relay is contacted.
