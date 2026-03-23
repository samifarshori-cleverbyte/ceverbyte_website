import argparse
import getpass

from sqlalchemy import select

from main import AdminUser, SessionLocal, hash_password


def create_admin(username: str, password: str) -> None:
    with SessionLocal() as session:
        existing = session.scalar(select(AdminUser).where(AdminUser.username == username))
        if existing:
            raise SystemExit(f"Admin user '{username}' already exists.")

        admin = AdminUser(username=username, password_hash=hash_password(password))
        session.add(admin)
        session.commit()


def main() -> None:
    parser = argparse.ArgumentParser(description="Create an admin user.")
    parser.add_argument("--username", help="Admin username")
    parser.add_argument("--password", help="Admin password (use prompt if omitted)")
    args = parser.parse_args()

    username = args.username or input("Admin username: ").strip()
    if not username:
        raise SystemExit("Username is required.")

    password = args.password or getpass.getpass("Admin password: ")
    if not password:
        raise SystemExit("Password is required.")

    create_admin(username, password)
    print("Admin user created.")


if __name__ == "__main__":
    main()
