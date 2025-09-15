from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Берём URL базы данных из переменной окружения
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise ValueError("DATABASE_URL is not set. Please set it in Helm values or environment.")

# Создаём движок SQLAlchemy
engine = create_engine(DATABASE_URL)

# Создаём сессию для работы с БД
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Базовый класс для моделей
Base = declarative_base()