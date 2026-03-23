import os
from pathlib import Path
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
import jwt
from jwt import PyJWTError
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import JSON, DateTime, Integer, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker

BASE_DIR = Path(__file__).resolve().parent
DATABASE_URL = f"sqlite:///{(BASE_DIR / 'cleverbyte.db').as_posix()}"
JWT_SECRET = os.getenv("JWT_SECRET", "change-me")
JWT_ALGORITHM = "HS256"
JWT_EXPIRES_MINUTES = int(os.getenv("JWT_EXPIRES_MINUTES", "60"))

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/admin/login")


class Base(DeclarativeBase):
    pass


class Service(Base):
    __tablename__ = "services"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[str] = mapped_column(Text)
    icon: Mapped[str] = mapped_column(String(50))
    color: Mapped[str] = mapped_column(String(100))
    features: Mapped[List[str]] = mapped_column(JSON)


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    category: Mapped[str] = mapped_column(String(100))
    description: Mapped[str] = mapped_column(Text)
    image_url: Mapped[str] = mapped_column(String(500))
    tags: Mapped[List[str]] = mapped_column(JSON)
    results: Mapped[List[str]] = mapped_column(JSON)
    client: Mapped[str] = mapped_column(String(200))


class CaseStudy(Base):
    __tablename__ = "case_studies"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    client: Mapped[str] = mapped_column(String(200))
    industry: Mapped[str] = mapped_column(String(100))
    duration: Mapped[str] = mapped_column(String(100))
    image_url: Mapped[str] = mapped_column(String(500))
    challenge: Mapped[str] = mapped_column(Text)
    solution: Mapped[str] = mapped_column(Text)
    results: Mapped[List[Dict[str, str]]] = mapped_column(JSON)
    technologies: Mapped[List[str]] = mapped_column(JSON)
    testimonial: Mapped[Dict[str, str]] = mapped_column(JSON)


class BlogPost(Base):
    __tablename__ = "blog_posts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    excerpt: Mapped[str] = mapped_column(Text)
    author: Mapped[str] = mapped_column(String(120))
    date: Mapped[str] = mapped_column(String(50))
    category: Mapped[str] = mapped_column(String(120))
    read_time: Mapped[str] = mapped_column(String(50))
    image_url: Mapped[str] = mapped_column(String(500))
    featured: Mapped[int] = mapped_column(Integer, default=0)


class TeamMember(Base):
    __tablename__ = "team_members"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    role: Mapped[str] = mapped_column(String(120))
    image_url: Mapped[str] = mapped_column(String(500))


class Career(Base):
    __tablename__ = "careers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200))
    department: Mapped[str] = mapped_column(String(120))
    location: Mapped[str] = mapped_column(String(120))
    type: Mapped[str] = mapped_column(String(80))
    salary: Mapped[str] = mapped_column(String(80))
    description: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(50))


class ContactSubmission(Base):
    __tablename__ = "contact_submissions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(200))
    company: Mapped[str] = mapped_column(String(200), default="")
    phone: Mapped[str] = mapped_column(String(50), default="")
    service: Mapped[str] = mapped_column(String(120), default="")
    budget: Mapped[str] = mapped_column(String(120), default="")
    message: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class StartProjectSubmission(Base):
    __tablename__ = "start_project_submissions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(200))
    company: Mapped[str] = mapped_column(String(200), default="")
    phone: Mapped[str] = mapped_column(String(50), default="")
    project_type: Mapped[str] = mapped_column(String(120))
    budget: Mapped[str] = mapped_column(String(120))
    timeline: Mapped[str] = mapped_column(String(120))
    description: Mapped[str] = mapped_column(Text)
    goals: Mapped[List[str]] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    username: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    is_active: Mapped[int] = mapped_column(Integer, default=1)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = ""
    phone: Optional[str] = ""
    service: Optional[str] = ""
    budget: Optional[str] = ""
    message: str


class StartProjectRequest(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = ""
    phone: Optional[str] = ""
    projectType: str
    budget: str
    timeline: str
    description: str
    goals: List[str] = Field(default_factory=list)


class SimpleResponse(BaseModel):
    id: int
    status: str


class AdminLoginRequest(BaseModel):
    username: str
    password: str


class AdminTokenResponse(BaseModel):
    accessToken: str
    tokenType: str = "bearer"


class AdminUserItem(BaseModel):
    id: int
    username: str
    isActive: bool


class ServiceItem(BaseModel):
    id: int
    title: str
    description: str
    icon: str
    color: str
    features: List[str]


class ProjectItem(BaseModel):
    id: int
    title: str
    category: str
    description: str
    imageUrl: str
    tags: List[str]
    results: List[str]
    client: str


class CaseStudyItem(BaseModel):
    id: int
    title: str
    client: str
    industry: str
    duration: str
    imageUrl: str
    challenge: str
    solution: str
    results: List[Dict[str, str]]
    technologies: List[str]
    testimonial: Dict[str, str]


class BlogPostItem(BaseModel):
    id: int
    title: str
    excerpt: str
    author: str
    date: str
    category: str
    readTime: str
    imageUrl: str
    featured: bool = False


class TeamMemberItem(BaseModel):
    id: int
    name: str
    role: str
    imageUrl: str


class CareerItem(BaseModel):
    id: int
    title: str
    department: str
    location: str
    type: str
    salary: str
    description: str
    status: str


class ContactSubmissionItem(BaseModel):
    id: int
    name: str
    email: EmailStr
    company: str
    phone: str
    service: str
    budget: str
    message: str
    createdAt: datetime


class StartProjectSubmissionItem(BaseModel):
    id: int
    name: str
    email: EmailStr
    company: str
    phone: str
    projectType: str
    budget: str
    timeline: str
    description: str
    goals: List[str]
    createdAt: datetime


app = FastAPI(title="CleverByte API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def create_access_token(subject: str) -> str:
    expire = datetime.utcnow() + timedelta(minutes=JWT_EXPIRES_MINUTES)
    payload = {"sub": subject, "exp": expire}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def get_current_admin(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> AdminUser:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        username = payload.get("sub")
    except PyJWTError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token") from exc

    if not username:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    admin = db.scalar(select(AdminUser).where(AdminUser.username == username))
    if not admin or not admin.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Admin not found")
    return admin


def seed_data(db: Session):
    if db.scalar(select(Service).limit(1)):
        return

    services = [
        Service(
            title="Machine Learning",
            description="Advanced ML models that learn from your data to make intelligent predictions and automate decision-making processes.",
            icon="Brain",
            color="from-blue-500 to-cyan-500",
            features=["Predictive Modeling", "Neural Networks", "Deep Learning", "Computer Vision"],
        ),
        Service(
            title="AI Chatbots & Virtual Assistants",
            description="Intelligent conversational agents that enhance customer engagement and provide 24/7 automated support.",
            icon="Bot",
            color="from-purple-500 to-pink-500",
            features=["Natural Language Processing", "24/7 Support", "Multi-Channel Integration", "Sentiment Analysis"],
        ),
        Service(
            title="Data Analytics & Intelligence",
            description="Transform raw data into actionable insights with our advanced analytics and visualization solutions.",
            icon="Database",
            color="from-green-500 to-emerald-500",
            features=["Big Data Processing", "Real-time Analytics", "Data Visualization", "Business Intelligence"],
        ),
        Service(
            title="Predictive Analytics",
            description="Forecast trends and behaviors with precision using state-of-the-art predictive modeling techniques.",
            icon="LineChart",
            color="from-orange-500 to-red-500",
            features=["Demand Forecasting", "Risk Assessment", "Customer Behavior", "Trend Analysis"],
        ),
        Service(
            title="AI Security & Fraud Detection",
            description="Protect your systems with AI-powered threat detection and automated security response mechanisms.",
            icon="Shield",
            color="from-indigo-500 to-blue-500",
            features=["Threat Detection", "Fraud Prevention", "Anomaly Detection", "Security Automation"],
        ),
        Service(
            title="Process Automation",
            description="Streamline operations and reduce costs with intelligent automation of repetitive business processes.",
            icon="Zap",
            color="from-yellow-500 to-orange-500",
            features=["RPA Integration", "Workflow Automation", "Document Processing", "Task Optimization"],
        ),
    ]

    projects = [
        Project(
            title="Healthcare AI Diagnosis System",
            category="Healthcare",
            description="AI-powered diagnostic system that improved accuracy by 45% and reduced diagnosis time by 60%.",
            image_url="https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["Machine Learning", "Computer Vision", "Healthcare"],
            results=["45% improved accuracy", "60% reduced diagnosis time", "99.2% reliability"],
            client="Major Healthcare Provider",
        ),
        Project(
            title="Retail Analytics Platform",
            category="E-Commerce",
            description="Predictive analytics solution that increased sales by 30% through intelligent customer insights.",
            image_url="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["Data Analytics", "Predictive AI", "Retail"],
            results=["30% sales increase", "40% better targeting", "2x customer engagement"],
            client="Global Retail Chain",
        ),
        Project(
            title="Smart Manufacturing Automation",
            category="Manufacturing",
            description="IoT and AI integration that reduced production downtime by 50% and optimized resource allocation.",
            image_url="https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["IoT", "Automation", "Manufacturing"],
            results=["50% reduced downtime", "35% cost savings", "70% efficiency gain"],
            client="Industrial Manufacturer",
        ),
        Project(
            title="Financial Fraud Detection",
            category="Finance",
            description="Real-time fraud detection system with 99.2% accuracy, preventing millions in potential losses.",
            image_url="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwMzMxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["Security", "Machine Learning", "Finance"],
            results=["99.2% detection rate", "$5M+ losses prevented", "Real-time alerts"],
            client="Banking Institution",
        ),
        Project(
            title="EdTech Learning Platform",
            category="Education",
            description="Personalized AI-driven learning platform that adapts to individual student needs and learning styles.",
            image_url="https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["Education", "Personalization", "NLP"],
            results=["65% improved engagement", "40% better retention", "100K+ students"],
            client="Online Learning Platform",
        ),
        Project(
            title="Supply Chain Optimization",
            category="E-Commerce",
            description="AI-powered supply chain system that optimized inventory and reduced logistics costs significantly.",
            image_url="https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            tags=["Optimization", "Logistics", "AI"],
            results=["25% cost reduction", "90% forecast accuracy", "50% faster delivery"],
            client="E-commerce Giant",
        ),
    ]

    case_studies = [
        CaseStudy(
            title="Healthcare AI Diagnosis System",
            client="MediCare Plus",
            industry="Healthcare",
            duration="8 months",
            image_url="https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
            challenge="The healthcare provider faced challenges with manual diagnosis processes that were time-consuming and prone to human error. They needed an AI solution to improve accuracy and efficiency.",
            solution="We developed an advanced machine learning system using computer vision and deep learning algorithms to analyze medical images and patient data. The system was trained on millions of data points to achieve high accuracy.",
            results=[
                {"metric": "45%", "description": "Improvement in diagnostic accuracy"},
                {"metric": "60%", "description": "Reduction in diagnosis time"},
                {"metric": "99.2%", "description": "System reliability rate"},
                {"metric": "10,000+", "description": "Patients diagnosed monthly"},
            ],
            technologies=["TensorFlow", "Python", "Computer Vision", "AWS", "React"],
            testimonial={
                "quote": "CleverByte Technologies transformed our diagnostic process. The AI system they built has saved countless hours and significantly improved patient outcomes.",
                "author": "Dr. Sarah Johnson",
                "position": "Chief Medical Officer, MediCare Plus",
            },
        ),
        CaseStudy(
            title="Retail Analytics Platform",
            client="ShopMax Global",
            industry="E-Commerce",
            duration="6 months",
            image_url="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
            challenge="The retail chain struggled with understanding customer behavior patterns and optimizing inventory management, leading to lost sales opportunities and excess stock.",
            solution="We implemented a comprehensive predictive analytics platform that analyzes customer data, purchase patterns, and market trends to provide actionable insights and automated inventory recommendations.",
            results=[
                {"metric": "30%", "description": "Increase in sales revenue"},
                {"metric": "40%", "description": "Better customer targeting"},
                {"metric": "2x", "description": "Customer engagement boost"},
                {"metric": "25%", "description": "Reduction in inventory costs"},
            ],
            technologies=["Python", "Apache Spark", "PostgreSQL", "React", "Azure"],
            testimonial={
                "quote": "The analytics platform exceeded our expectations. We now make data-driven decisions that have significantly boosted our bottom line.",
                "author": "Michael Chen",
                "position": "CEO, ShopMax Global",
            },
        ),
        CaseStudy(
            title="Smart Manufacturing Automation",
            client="TechFab Industries",
            industry="Manufacturing",
            duration="10 months",
            image_url="https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080",
            challenge="Frequent production downtime and inefficient resource allocation were causing significant losses. The manufacturer needed an intelligent system to optimize operations.",
            solution="We designed an IoT-enabled smart manufacturing system with predictive maintenance capabilities, real-time monitoring, and AI-powered resource optimization algorithms.",
            results=[
                {"metric": "50%", "description": "Reduction in downtime"},
                {"metric": "35%", "description": "Cost savings achieved"},
                {"metric": "70%", "description": "Efficiency improvement"},
                {"metric": "90%", "description": "Predictive maintenance accuracy"},
            ],
            technologies=["IoT Sensors", "Python", "Machine Learning", "Node.js", "MongoDB"],
            testimonial={
                "quote": "This automation solution revolutionized our production floor. The ROI was evident within the first quarter of implementation.",
                "author": "Robert Martinez",
                "position": "Operations Director, TechFab Industries",
            },
        ),
    ]

    blog_posts = [
        BlogPost(
            title="The Future of AI in Healthcare: Transforming Patient Care",
            excerpt="Discover how artificial intelligence is revolutionizing healthcare delivery, from diagnosis to treatment planning, and what it means for the future of medicine.",
            author="Dr. Sarah Johnson",
            date="March 8, 2026",
            category="Healthcare",
            read_time="8 min read",
            image_url="https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=1,
        ),
        BlogPost(
            title="Machine Learning Best Practices for Enterprise",
            excerpt="A comprehensive guide to implementing machine learning solutions at scale in enterprise environments.",
            author="Michael Chen",
            date="March 5, 2026",
            category="Machine Learning",
            read_time="6 min read",
            image_url="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwMzMxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
        BlogPost(
            title="Understanding Natural Language Processing in 2026",
            excerpt="Explore the latest advancements in NLP and how they are changing the way we interact with technology.",
            author="Emily Rodriguez",
            date="March 2, 2026",
            category="NLP",
            read_time="5 min read",
            image_url="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
        BlogPost(
            title="AI-Powered Automation: ROI and Implementation",
            excerpt="Learn how to calculate ROI and successfully implement AI automation in your business processes.",
            author="David Kim",
            date="February 28, 2026",
            category="Automation",
            read_time="7 min read",
            image_url="https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
        BlogPost(
            title="Data Privacy and AI: Navigating Regulations",
            excerpt="Understanding the latest data privacy regulations and how they impact AI development.",
            author="Sarah Johnson",
            date="February 25, 2026",
            category="Security",
            read_time="9 min read",
            image_url="https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
        BlogPost(
            title="Computer Vision Applications in Retail",
            excerpt="How computer vision is transforming the retail experience and driving customer engagement.",
            author="Michael Chen",
            date="February 22, 2026",
            category="Computer Vision",
            read_time="6 min read",
            image_url="https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
        BlogPost(
            title="Building Ethical AI: A Framework for Developers",
            excerpt="Essential guidelines and best practices for developing ethical and responsible AI systems.",
            author="Emily Rodriguez",
            date="February 19, 2026",
            category="AI Ethics",
            read_time="10 min read",
            image_url="https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzMxMTMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            featured=0,
        ),
    ]

    team = [
        TeamMember(
            name="Sarah Johnson",
            role="CEO & Co-Founder",
            image_url="https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzMxMTMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        ),
        TeamMember(
            name="Michael Chen",
            role="CTO & Co-Founder",
            image_url="https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        ),
        TeamMember(
            name="Emily Rodriguez",
            role="Head of AI Research",
            image_url="https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        ),
        TeamMember(
            name="David Kim",
            role="Lead Data Scientist",
            image_url="https://images.unsplash.com/photo-1760493828288-d2dbb70d18c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZWNoJTIwaW5ub3ZhdGlvbiUyMGxhYnxlbnwxfHx8fDE3NzMxMzcyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        ),
    ]

    careers = [
        Career(
            title="Senior Machine Learning Engineer",
            department="Engineering",
            location="San Francisco, CA",
            type="Full-time",
            salary="$150k - $200k",
            description="Lead the development of cutting-edge ML models and mentor junior engineers.",
            status="Open",
        ),
        Career(
            title="AI Research Scientist",
            department="Research",
            location="Remote",
            type="Full-time",
            salary="$160k - $220k",
            description="Conduct groundbreaking research in deep learning and neural networks.",
            status="Open",
        ),
        Career(
            title="Data Scientist",
            department="Analytics",
            location="San Francisco, CA",
            type="Full-time",
            salary="$120k - $160k",
            description="Transform complex data into actionable insights for our clients.",
            status="Open",
        ),
        Career(
            title="Full Stack Developer",
            department="Engineering",
            location="Hybrid",
            type="Full-time",
            salary="$110k - $150k",
            description="Build scalable web applications that power our AI solutions.",
            status="Open",
        ),
        Career(
            title="Product Manager - AI Solutions",
            department="Product",
            location="San Francisco, CA",
            type="Full-time",
            salary="$140k - $180k",
            description="Define product strategy and roadmap for our AI platform.",
            status="Open",
        ),
        Career(
            title="DevOps Engineer",
            department="Infrastructure",
            location="Remote",
            type="Full-time",
            salary="$130k - $170k",
            description="Build and maintain scalable infrastructure for ML workloads.",
            status="Open",
        ),
    ]

    db.add_all(services + projects + case_studies + blog_posts + team + careers)
    db.commit()


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as session:
        seed_data(session)


@app.get("/api/services", response_model=List[ServiceItem])
def get_services(db: Session = Depends(get_db)):
    services = db.scalars(select(Service)).all()
    return [
        ServiceItem(
            id=service.id,
            title=service.title,
            description=service.description,
            icon=service.icon,
            color=service.color,
            features=service.features,
        )
        for service in services
    ]


@app.get("/api/projects", response_model=List[ProjectItem])
def get_projects(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = select(Project)
    if category and category != "All":
        query = query.where(Project.category == category)
    projects = db.scalars(query).all()
    return [
        ProjectItem(
            id=project.id,
            title=project.title,
            category=project.category,
            description=project.description,
            imageUrl=project.image_url,
            tags=project.tags,
            results=project.results,
            client=project.client,
        )
        for project in projects
    ]


@app.get("/api/case-studies", response_model=List[CaseStudyItem])
def get_case_studies(db: Session = Depends(get_db)):
    studies = db.scalars(select(CaseStudy)).all()
    return [
        CaseStudyItem(
            id=study.id,
            title=study.title,
            client=study.client,
            industry=study.industry,
            duration=study.duration,
            imageUrl=study.image_url,
            challenge=study.challenge,
            solution=study.solution,
            results=study.results,
            technologies=study.technologies,
            testimonial=study.testimonial,
        )
        for study in studies
    ]


@app.get("/api/blog", response_model=List[BlogPostItem])
def get_blog_posts(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = select(BlogPost)
    if category and category != "All":
        query = query.where(BlogPost.category == category)
    posts = db.scalars(query).all()
    return [
        BlogPostItem(
            id=post.id,
            title=post.title,
            excerpt=post.excerpt,
            author=post.author,
            date=post.date,
            category=post.category,
            readTime=post.read_time,
            imageUrl=post.image_url,
            featured=bool(post.featured),
        )
        for post in posts
    ]


@app.get("/api/team", response_model=List[TeamMemberItem])
def get_team(db: Session = Depends(get_db)):
    members = db.scalars(select(TeamMember)).all()
    return [
        TeamMemberItem(
            id=member.id,
            name=member.name,
            role=member.role,
            imageUrl=member.image_url,
        )
        for member in members
    ]


@app.get("/api/careers", response_model=List[CareerItem])
def get_careers(db: Session = Depends(get_db)):
    careers = db.scalars(select(Career)).all()
    return [
        CareerItem(
            id=career.id,
            title=career.title,
            department=career.department,
            location=career.location,
            type=career.type,
            salary=career.salary,
            description=career.description,
            status=career.status,
        )
        for career in careers
    ]


@app.post("/api/contact", response_model=SimpleResponse)
def submit_contact(payload: ContactRequest, db: Session = Depends(get_db)):
    submission = ContactSubmission(
        name=payload.name,
        email=str(payload.email),
        company=payload.company or "",
        phone=payload.phone or "",
        service=payload.service or "",
        budget=payload.budget or "",
        message=payload.message,
    )
    db.add(submission)
    db.commit()
    db.refresh(submission)
    return SimpleResponse(id=submission.id, status="received")


@app.post("/api/start-project", response_model=SimpleResponse)
def submit_start_project(payload: StartProjectRequest, db: Session = Depends(get_db)):
    submission = StartProjectSubmission(
        name=payload.name,
        email=str(payload.email),
        company=payload.company or "",
        phone=payload.phone or "",
        project_type=payload.projectType,
        budget=payload.budget,
        timeline=payload.timeline,
        description=payload.description,
        goals=payload.goals,
    )
    db.add(submission)
    db.commit()
    db.refresh(submission)
    return SimpleResponse(id=submission.id, status="received")


@app.post("/api/admin/login", response_model=AdminTokenResponse)
def admin_login(payload: AdminLoginRequest, db: Session = Depends(get_db)):
    admin = db.scalar(select(AdminUser).where(AdminUser.username == payload.username))
    if not admin or not verify_password(payload.password, admin.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    if not admin.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin disabled")
    token = create_access_token(admin.username)
    return AdminTokenResponse(accessToken=token)


@app.get("/api/admin/me", response_model=AdminUserItem)
def admin_me(admin: AdminUser = Depends(get_current_admin)):
    return AdminUserItem(id=admin.id, username=admin.username, isActive=bool(admin.is_active))


@app.get("/api/admin/contacts", response_model=List[ContactSubmissionItem], dependencies=[Depends(get_current_admin)])
def admin_contacts(db: Session = Depends(get_db)):
    contacts = db.scalars(select(ContactSubmission).order_by(ContactSubmission.created_at.desc())).all()
    return [
        ContactSubmissionItem(
            id=item.id,
            name=item.name,
            email=item.email,
            company=item.company,
            phone=item.phone,
            service=item.service,
            budget=item.budget,
            message=item.message,
            createdAt=item.created_at,
        )
        for item in contacts
    ]


@app.get(
    "/api/admin/start-projects",
    response_model=List[StartProjectSubmissionItem],
    dependencies=[Depends(get_current_admin)],
)
def admin_start_projects(db: Session = Depends(get_db)):
    submissions = db.scalars(select(StartProjectSubmission).order_by(StartProjectSubmission.created_at.desc())).all()
    return [
        StartProjectSubmissionItem(
            id=item.id,
            name=item.name,
            email=item.email,
            company=item.company,
            phone=item.phone,
            projectType=item.project_type,
            budget=item.budget,
            timeline=item.timeline,
            description=item.description,
            goals=item.goals,
            createdAt=item.created_at,
        )
        for item in submissions
    ]


@app.post("/api/admin/services", response_model=ServiceItem, dependencies=[Depends(get_current_admin)])
def create_service(payload: ServiceItem, db: Session = Depends(get_db)):
    service = Service(
        title=payload.title,
        description=payload.description,
        icon=payload.icon,
        color=payload.color,
        features=payload.features,
    )
    db.add(service)
    db.commit()
    db.refresh(service)
    return ServiceItem(
        id=service.id,
        title=service.title,
        description=service.description,
        icon=service.icon,
        color=service.color,
        features=service.features,
    )


@app.put("/api/admin/services/{service_id}", response_model=ServiceItem, dependencies=[Depends(get_current_admin)])
def update_service(service_id: int, payload: ServiceItem, db: Session = Depends(get_db)):
    service = db.get(Service, service_id)
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    service.title = payload.title
    service.description = payload.description
    service.icon = payload.icon
    service.color = payload.color
    service.features = payload.features
    db.commit()
    return ServiceItem(
        id=service.id,
        title=service.title,
        description=service.description,
        icon=service.icon,
        color=service.color,
        features=service.features,
    )


@app.delete("/api/admin/services/{service_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_service(service_id: int, db: Session = Depends(get_db)):
    service = db.get(Service, service_id)
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    db.delete(service)
    db.commit()


@app.post("/api/admin/projects", response_model=ProjectItem, dependencies=[Depends(get_current_admin)])
def create_project(payload: ProjectItem, db: Session = Depends(get_db)):
    project = Project(
        title=payload.title,
        category=payload.category,
        description=payload.description,
        image_url=payload.imageUrl,
        tags=payload.tags,
        results=payload.results,
        client=payload.client,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return ProjectItem(
        id=project.id,
        title=project.title,
        category=project.category,
        description=project.description,
        imageUrl=project.image_url,
        tags=project.tags,
        results=project.results,
        client=project.client,
    )


@app.put("/api/admin/projects/{project_id}", response_model=ProjectItem, dependencies=[Depends(get_current_admin)])
def update_project(project_id: int, payload: ProjectItem, db: Session = Depends(get_db)):
    project = db.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    project.title = payload.title
    project.category = payload.category
    project.description = payload.description
    project.image_url = payload.imageUrl
    project.tags = payload.tags
    project.results = payload.results
    project.client = payload.client
    db.commit()
    return ProjectItem(
        id=project.id,
        title=project.title,
        category=project.category,
        description=project.description,
        imageUrl=project.image_url,
        tags=project.tags,
        results=project.results,
        client=project.client,
    )


@app.delete("/api/admin/projects/{project_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()


@app.post("/api/admin/case-studies", response_model=CaseStudyItem, dependencies=[Depends(get_current_admin)])
def create_case_study(payload: CaseStudyItem, db: Session = Depends(get_db)):
    study = CaseStudy(
        title=payload.title,
        client=payload.client,
        industry=payload.industry,
        duration=payload.duration,
        image_url=payload.imageUrl,
        challenge=payload.challenge,
        solution=payload.solution,
        results=payload.results,
        technologies=payload.technologies,
        testimonial=payload.testimonial,
    )
    db.add(study)
    db.commit()
    db.refresh(study)
    return CaseStudyItem(
        id=study.id,
        title=study.title,
        client=study.client,
        industry=study.industry,
        duration=study.duration,
        imageUrl=study.image_url,
        challenge=study.challenge,
        solution=study.solution,
        results=study.results,
        technologies=study.technologies,
        testimonial=study.testimonial,
    )


@app.put("/api/admin/case-studies/{study_id}", response_model=CaseStudyItem, dependencies=[Depends(get_current_admin)])
def update_case_study(study_id: int, payload: CaseStudyItem, db: Session = Depends(get_db)):
    study = db.get(CaseStudy, study_id)
    if not study:
        raise HTTPException(status_code=404, detail="Case study not found")
    study.title = payload.title
    study.client = payload.client
    study.industry = payload.industry
    study.duration = payload.duration
    study.image_url = payload.imageUrl
    study.challenge = payload.challenge
    study.solution = payload.solution
    study.results = payload.results
    study.technologies = payload.technologies
    study.testimonial = payload.testimonial
    db.commit()
    return CaseStudyItem(
        id=study.id,
        title=study.title,
        client=study.client,
        industry=study.industry,
        duration=study.duration,
        imageUrl=study.image_url,
        challenge=study.challenge,
        solution=study.solution,
        results=study.results,
        technologies=study.technologies,
        testimonial=study.testimonial,
    )


@app.delete("/api/admin/case-studies/{study_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_case_study(study_id: int, db: Session = Depends(get_db)):
    study = db.get(CaseStudy, study_id)
    if not study:
        raise HTTPException(status_code=404, detail="Case study not found")
    db.delete(study)
    db.commit()


@app.post("/api/admin/blog", response_model=BlogPostItem, dependencies=[Depends(get_current_admin)])
def create_blog_post(payload: BlogPostItem, db: Session = Depends(get_db)):
    post = BlogPost(
        title=payload.title,
        excerpt=payload.excerpt,
        author=payload.author,
        date=payload.date,
        category=payload.category,
        read_time=payload.readTime,
        image_url=payload.imageUrl,
        featured=1 if payload.featured else 0,
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return BlogPostItem(
        id=post.id,
        title=post.title,
        excerpt=post.excerpt,
        author=post.author,
        date=post.date,
        category=post.category,
        readTime=post.read_time,
        imageUrl=post.image_url,
        featured=bool(post.featured),
    )


@app.put("/api/admin/blog/{post_id}", response_model=BlogPostItem, dependencies=[Depends(get_current_admin)])
def update_blog_post(post_id: int, payload: BlogPostItem, db: Session = Depends(get_db)):
    post = db.get(BlogPost, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    post.title = payload.title
    post.excerpt = payload.excerpt
    post.author = payload.author
    post.date = payload.date
    post.category = payload.category
    post.read_time = payload.readTime
    post.image_url = payload.imageUrl
    post.featured = 1 if payload.featured else 0
    db.commit()
    return BlogPostItem(
        id=post.id,
        title=post.title,
        excerpt=post.excerpt,
        author=post.author,
        date=post.date,
        category=post.category,
        readTime=post.read_time,
        imageUrl=post.image_url,
        featured=bool(post.featured),
    )


@app.delete("/api/admin/blog/{post_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_blog_post(post_id: int, db: Session = Depends(get_db)):
    post = db.get(BlogPost, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    db.delete(post)
    db.commit()


@app.post("/api/admin/team", response_model=TeamMemberItem, dependencies=[Depends(get_current_admin)])
def create_team_member(payload: TeamMemberItem, db: Session = Depends(get_db)):
    member = TeamMember(
        name=payload.name,
        role=payload.role,
        image_url=payload.imageUrl,
    )
    db.add(member)
    db.commit()
    db.refresh(member)
    return TeamMemberItem(id=member.id, name=member.name, role=member.role, imageUrl=member.image_url)


@app.put("/api/admin/team/{member_id}", response_model=TeamMemberItem, dependencies=[Depends(get_current_admin)])
def update_team_member(member_id: int, payload: TeamMemberItem, db: Session = Depends(get_db)):
    member = db.get(TeamMember, member_id)
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found")
    member.name = payload.name
    member.role = payload.role
    member.image_url = payload.imageUrl
    db.commit()
    return TeamMemberItem(id=member.id, name=member.name, role=member.role, imageUrl=member.image_url)


@app.delete("/api/admin/team/{member_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_team_member(member_id: int, db: Session = Depends(get_db)):
    member = db.get(TeamMember, member_id)
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found")
    db.delete(member)
    db.commit()


@app.post("/api/admin/careers", response_model=CareerItem, dependencies=[Depends(get_current_admin)])
def create_career(payload: CareerItem, db: Session = Depends(get_db)):
    career = Career(
        title=payload.title,
        department=payload.department,
        location=payload.location,
        type=payload.type,
        salary=payload.salary,
        description=payload.description,
        status=payload.status,
    )
    db.add(career)
    db.commit()
    db.refresh(career)
    return CareerItem(
        id=career.id,
        title=career.title,
        department=career.department,
        location=career.location,
        type=career.type,
        salary=career.salary,
        description=career.description,
        status=career.status,
    )


@app.put("/api/admin/careers/{career_id}", response_model=CareerItem, dependencies=[Depends(get_current_admin)])
def update_career(career_id: int, payload: CareerItem, db: Session = Depends(get_db)):
    career = db.get(Career, career_id)
    if not career:
        raise HTTPException(status_code=404, detail="Career not found")
    career.title = payload.title
    career.department = payload.department
    career.location = payload.location
    career.type = payload.type
    career.salary = payload.salary
    career.description = payload.description
    career.status = payload.status
    db.commit()
    return CareerItem(
        id=career.id,
        title=career.title,
        department=career.department,
        location=career.location,
        type=career.type,
        salary=career.salary,
        description=career.description,
        status=career.status,
    )


@app.delete("/api/admin/careers/{career_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_career(career_id: int, db: Session = Depends(get_db)):
    career = db.get(Career, career_id)
    if not career:
        raise HTTPException(status_code=404, detail="Career not found")
    db.delete(career)
    db.commit()
