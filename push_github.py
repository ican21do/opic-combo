import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def run_git(args: list[str], check: bool = False) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=BASE_DIR, check=check)


def main() -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

    print("=" * 64)
    print("  🚀 OPIc Combo Studio — GitHub Pages 업로드")
    print("  (개인 녹음 폴더 recordings/ 는 자동 제외됩니다)")
    print("=" * 64)

    # Check remote origin
    res = subprocess.run(
        ["git", "remote", "get-url", "origin"],
        cwd=BASE_DIR,
        capture_output=True,
        text=True,
    )
    if res.returncode != 0 or not res.stdout.strip():
        repo_url = input("GitHub 저장소 주소를 입력하세요 (예: https://github.com/ican21do/opic-combo.git): ").strip()
        if not repo_url:
            print("주소가 입력되지 않아 종료합니다.")
            return 1
        run_git(["remote", "add", "origin", repo_url], check=True)
    else:
        print(f"▶ 연결된 저장소: {res.stdout.strip()}")

    run_git(["add", "-A"])
    diff_res = run_git(["diff", "--cached", "--quiet"])
    if diff_res.returncode != 0:
        run_git(["commit", "-m", "Update OPIc Combo Studio"])

    run_git(["branch", "-M", "main"])
    print("\n▶ GitHub로 파일을 업로드합니다... (로그인 창이 뜨면 브라우저 승인을 진행해 주세요)\n")
    push_res = run_git(["push", "-u", "origin", "main"])

    if push_res.returncode != 0:
        print("\n❌ 업로드에 실패했습니다. GitHub 로그인 상태를 확인한 뒤 다시 실행해 주세요.")
        return 1

    print("\n" + "=" * 64)
    print("  ✅ GitHub 업로드 성공!")
    print("  1) https://github.com/ican21do/opic-combo/settings/pages 접속")
    print("  2) Build and deployment -> Source 를 'GitHub Actions' 로 변경")
    print("  3) 약 1분 뒤 https://ican21do.github.io/opic-combo/ 에서 실행!")
    print("=" * 64)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
