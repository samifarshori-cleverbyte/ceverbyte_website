import argparse
import getpass

from sqlalchemy import select

from main import AdminUser, SessionLocal, hash_password


def update_password(username: str, password: str) -> None:
    with SessionLocal() as session:
        admin = session.scalar(select(AdminUser).where(AdminUser.username == username))
        if not admin:
            raise SystemExit(f"Admin user '{username}' not found.")

        admin.password_hash = hash_password(password)
        session.commit()


def main() -> None:
    parser = argparse.ArgumentParser(description="Update an admin password.")
    parser.add_argument("--username", help="Admin username")
    parser.add_argument("--password", help="New password (use prompt if omitted)")
    args = parser.parse_args()

    username = args.username or input("Admin username: ").strip()
    if not username:
        raise SystemExit("Username is required.")

    password = args.password or getpass.getpass("New password: ")
    if not password:
        raise SystemExit("Password is required.")

    update_password(username, password)
    print("Admin password updated.")


if __name__ == "__main__":
    main()
