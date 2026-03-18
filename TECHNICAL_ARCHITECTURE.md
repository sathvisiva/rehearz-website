# Slidewise — Technical Architecture

## 1. Architecture Overview

Slidewise is a **real-time AI presentation coaching platform** that combines slide content understanding with live speech analysis. The architecture must support:

- Sub-2-second AI question generation latency
- Real-time audio capture, transcription, and analysis
- Large file ingestion and vision-model parsing
- OAuth integrations with Google Workspace and Microsoft Graph
- Incremental session persistence (no data loss on disconnect)
- Encrypted storage of confidential slide content

### Architecture Style: **Event-Driven Microservices + Real-Time Streaming**

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                  │
│                                                                         │
│   ┌──────────────┐   ┌──────────────┐   ┌───────────────────────────┐  │
│   │  Web App      │   │  Mobile PWA  │   │  Chrome Extension (P3)   │  │
│   │  (Next.js)    │   │  (PWA)       │   │                           │  │
│   └──────┬───────┘   └──────┬───────┘   └───────────┬───────────────┘  │
│          │                  │                        │                   │
│   ┌──────┴──────────────────┴────────────────────────┴───────────────┐  │
│   │                    WebSocket + REST Gateway                       │  │
│   └──────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         API GATEWAY / BFF                               │
│                                                                         │
│   ┌────────────────────────────────────────────────────────────────┐    │
│   │  API Gateway (Kong / AWS API Gateway)                          │    │
│   │  - Rate limiting, auth validation, request routing             │    │
│   │  - WebSocket upgrade for real-time sessions                    │    │
│   └────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          ▼                         ▼                         ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐
│  Auth Service    │  │  Core API        │  │  Real-Time Session       │
│                  │  │  Service         │  │  Service                 │
│  - JWT/OAuth     │  │                  │  │                          │
│  - User mgmt    │  │  - Deck CRUD     │  │  - WebSocket mgmt       │
│  - Google OAuth  │  │  - Session mgmt  │  │  - Audio stream ingest  │
│  - MS OAuth      │  │  - Progress API  │  │  - Live transcription   │
│                  │  │  - Export API    │  │  - Real-time scoring     │
└──────────────────┘  └──────────────────┘  └──────────────────────────┘
                                │                         │
          ┌─────────────────────┼─────────────────────────┤
          ▼                     ▼                         ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────────────┐
│  Deck Ingestion  │  │  AI Engine       │  │  Delivery Analysis       │
│  Pipeline        │  │  Service         │  │  Service                 │
│                  │  │                  │  │                          │
│  - PDF parser    │  │  - Scrutiny      │  │  - Filler detection     │
│  - PPTX parser   │  │  - Q generation  │  │  - WPM tracking         │
│  - Vision model  │  │  - Answer score  │  │  - Energy/confidence    │
│  - Google sync   │  │  - Rewrite gen   │  │  - Transcript assembly  │
│  - MS sync       │  │  - Persona mgmt  │  │                          │
└──────────────────┘  └──────────────────┘  └──────────────────────────┘
          │                     │                         │
          ▼                     ▼                         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                                     │
│                                                                         │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │
│   │  PostgreSQL   │  │  Redis       │  │  S3 / Blob   │  │  Vector  │  │
│   │  (Primary DB) │  │  (Cache +    │  │  Storage     │  │  DB      │  │
│   │              │  │   Pub/Sub)   │  │  (Files)     │  │ (Pinecone│  │
│   │              │  │              │  │              │  │  /pgvec) │  │
│   └──────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Technology Stack

### Frontend
| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Web Framework | **Next.js 14+ (App Router)** | SSR for fast initial load (<2s), API routes as BFF, React Server Components |
| Language | **TypeScript** | Type safety across client and shared types |
| State Management | **Zustand** | Lightweight, minimal boilerplate for session state |
| Real-time Audio | **Web Audio API + MediaRecorder** | Browser-native audio capture, chunked streaming |
| WebSocket Client | **native WebSocket + reconnecting-websocket** | Lightweight, binary streaming for audio chunks, auto-reconnect |
| UI Framework | **Tailwind CSS + Radix UI** | Accessible components (WCAG 2.1 AA), rapid development |
| Charts | **Recharts** | Line charts (progress), bar charts (WPM), heatmaps |
| PWA | **next-pwa** | Service worker for offline transcript access, installable |

### Backend
| Layer | Technology | Rationale |
|-------|-----------|-----------|
| API Framework | **Python 3.12 + FastAPI** | Async-native, Pydantic validation, auto-generated OpenAPI docs, excellent ML/AI ecosystem |
| Real-Time Layer | **FastAPI WebSockets + python-socketio** | Native async WebSocket support in FastAPI; python-socketio for room/namespace management |
| Task Queue | **Celery + Redis broker** | Async deck parsing, report generation, background jobs; mature Python ecosystem |
| Auth | **Authlib + python-jose** | Google/Microsoft OAuth2 flows; JWT issuance and validation |
| ORM | **SQLAlchemy 2.0 (async) + Alembic** | Async ORM with native PostgreSQL/pgvector support; Alembic for migrations |
| File Processing | **python-pptx + PyMuPDF (fitz) + Pillow** | Native Python libraries for PPTX/PDF parsing and image extraction |
| NLP | **spaCy** | Filler word detection with POS tagging, lightweight on-server NLP |
| Validation | **Pydantic v2** | Request/response validation, settings management, data serialization |
| Server | **Uvicorn + Gunicorn** | ASGI server with multiple worker processes for production |

### AI / ML
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Speech-to-Text | **Deepgram Nova-2** (primary) / **Whisper** (fallback) | Deepgram: real-time streaming STT with <300ms latency. Whisper: self-hosted fallback for privacy-sensitive customers |
| Text-to-Speech | **ElevenLabs** / **OpenAI TTS** | Natural-sounding AI question delivery |
| LLM (Question Gen) | **Claude Sonnet 4.6** | Contextual question generation, answer scoring, deck scrutiny. Best reasoning-to-latency ratio |
| LLM (Scrutiny/Rewrite) | **Claude Opus 4.6** | Deep analysis for scrutiny reports and rewrite suggestions (async, latency-tolerant) |
| Vision Model | **Claude Vision** | Parse chart-heavy / image-heavy slides into structured text |
| Embeddings | **Voyage AI / OpenAI text-embedding-3-small** | Slide content embeddings for semantic question deduplication |
| Vector Store | **pgvector** (PostgreSQL extension) | Store slide embeddings, question history; avoid separate infra |

### Infrastructure
| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Cloud | **AWS** | ECS Fargate (containers), S3 (files), CloudFront (CDN) |
| Database | **PostgreSQL 16 (RDS)** | Primary relational store + pgvector extension |
| Cache / Pub-Sub | **Redis (ElastiCache)** | Session state cache, Celery broker, real-time pub/sub |
| Object Storage | **S3** | Original deck files, audio recordings, exported PDFs |
| CDN | **CloudFront** | Static assets, slide thumbnail delivery |
| Secrets | **AWS Secrets Manager** | OAuth tokens, API keys, encryption keys |
| Monitoring | **Datadog** | APM, logs, real-time latency dashboards |
| CI/CD | **GitHub Actions** | Build, test, deploy pipelines |
| IaC | **Terraform** | Reproducible infrastructure |

---

## 3. Backend Project Structure (FastAPI)

```
backend/
├── app/
│   ├── main.py                      # FastAPI app factory, middleware, lifespan events
│   ├── config.py                    # Pydantic Settings (env vars, secrets)
│   ├── dependencies.py              # Dependency injection (db session, current_user, redis)
│   │
│   ├── routers/                     # FastAPI APIRouter modules
│   │   ├── auth.py                  # /api/auth/* — register, login, OAuth
│   │   ├── decks.py                 # /api/decks/* — upload, sync, CRUD
│   │   ├── sessions.py              # /api/sessions/* — create, detail, transcript
│   │   ├── scrutiny.py              # /api/decks/{id}/scrutiny, FAQ
│   │   ├── progress.py              # /api/decks/{id}/progress, heatmap
│   │   └── exports.py               # /api/sessions/{id}/export/*
│   │
│   ├── models/                      # SQLAlchemy ORM models
│   │   ├── user.py
│   │   ├── deck.py
│   │   ├── slide.py
│   │   ├── session.py
│   │   ├── session_question.py
│   │   ├── scrutiny.py
│   │   └── faq.py
│   │
│   ├── schemas/                     # Pydantic request/response schemas
│   │   ├── auth.py
│   │   ├── deck.py
│   │   ├── session.py
│   │   ├── scrutiny.py
│   │   └── progress.py
│   │
│   ├── services/                    # Business logic layer
│   │   ├── auth_service.py
│   │   ├── deck_service.py
│   │   ├── session_service.py
│   │   ├── delivery_analyzer.py     # Filler detection, WPM, energy scoring
│   │   ├── progress_service.py
│   │   └── export_service.py
│   │
│   ├── ai/                          # AI engine modules
│   │   ├── question_generator/
│   │   ├── answer_scorer/
│   │   ├── deck_scrutinizer/
│   │   ├── faq_generator/
│   │   ├── slide_rewriter/
│   │   ├── llm_client.py            # Anthropic SDK wrapper, model routing
│   │   └── prompt_templates.py      # All prompt templates, versioned
│   │
│   ├── ingestion/                   # Deck parsing pipeline
│   │   ├── pdf_parser.py            # PyMuPDF-based extraction
│   │   ├── pptx_parser.py           # python-pptx-based extraction
│   │   ├── vision_processor.py      # Claude Vision for image-heavy slides
│   │   ├── slide_normalizer.py      # Unified ParsedSlide output
│   │   ├── embedding_generator.py   # Voyage AI / text-embedding
│   │   ├── thumbnail_generator.py   # Pillow-based thumbnail creation
│   │   └── google_sync.py           # Google Slides OAuth sync worker
│   │
│   ├── realtime/                    # WebSocket session management
│   │   ├── ws_manager.py            # Connection manager, room management
│   │   ├── session_state_machine.py # IDLE → LISTENING → PROCESSING → etc.
│   │   ├── audio_router.py          # Routes audio chunks to Deepgram
│   │   ├── deepgram_client.py       # Streaming STT integration
│   │   └── tts_client.py            # ElevenLabs / OpenAI TTS
│   │
│   ├── core/                        # Cross-cutting concerns
│   │   ├── security.py              # JWT creation/validation, password hashing
│   │   ├── encryption.py            # AES-256 / KMS envelope encryption
│   │   ├── oauth.py                 # Google/Microsoft OAuth2 flows
│   │   └── exceptions.py            # Custom exception handlers
│   │
│   └── db/
│       ├── database.py              # Async SQLAlchemy engine + session factory
│       └── redis.py                 # aioredis connection pool
│
├── workers/
│   ├── celery_app.py                # Celery app configuration
│   ├── tasks/
│   │   ├── deck_parsing.py          # Async deck ingestion task
│   │   ├── scrutiny_report.py       # Async scrutiny generation task
│   │   ├── faq_generation.py        # Pre-session FAQ task
│   │   └── question_pregeneration.py # Pre-generate questions at session start
│   └── beat_schedule.py             # Periodic tasks (sync refresh, cleanup)
│
├── alembic/                         # Database migrations
│   ├── versions/
│   └── env.py
│
├── tests/
│   ├── conftest.py                  # Fixtures (async client, test DB, mocks)
│   ├── test_routers/
│   ├── test_services/
│   ├── test_ai/
│   └── test_ingestion/
│
├── pyproject.toml                   # Dependencies (uv/poetry)
├── Dockerfile
├── docker-compose.yml               # Local dev: FastAPI + PostgreSQL + Redis + Celery
└── .env.example
```

### Key FastAPI Patterns Used

**Dependency Injection:**
```python
from fastapi import Depends, APIRouter
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter(prefix="/api/decks", tags=["decks"])

@router.post("/upload")
async def upload_deck(
    file: UploadFile,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
    redis: Redis = Depends(get_redis),
):
    ...
```

**WebSocket Session Endpoint:**
```python
from fastapi import WebSocket, WebSocketDisconnect

@router.websocket("/ws/session/{session_id}")
async def session_websocket(
    websocket: WebSocket,
    session_id: UUID,
    token: str = Query(...),
    db: AsyncSession = Depends(get_db),
):
    user = await verify_ws_token(token)
    await ws_manager.connect(websocket, session_id, user.id)
    try:
        while True:
            data = await websocket.receive()
            if "bytes" in data:
                await audio_router.process_chunk(session_id, data["bytes"])
            elif "text" in data:
                event = json.loads(data["text"])
                await handle_session_event(session_id, event)
    except WebSocketDisconnect:
        await ws_manager.disconnect(session_id, user.id)
```

**Celery Task Example:**
```python
from workers.celery_app import celery

@celery.task(bind=True, max_retries=3)
def parse_deck_task(self, deck_id: str, file_path: str, source_type: str):
    """Async deck parsing — triggered after upload."""
    try:
        if source_type == "upload_pdf":
            slides = pdf_parser.extract(file_path)
        elif source_type == "upload_pptx":
            slides = pptx_parser.extract(file_path)

        normalized = slide_normalizer.normalize(slides)
        # Fan out vision processing for image-heavy slides
        vision_tasks = group(
            process_slide_vision.s(slide) for slide in normalized if slide.images
        )
        vision_tasks.apply_async()

        embeddings = embedding_generator.batch_embed(normalized)
        store_slides(deck_id, normalized, embeddings)
    except Exception as exc:
        self.retry(exc=exc, countdown=2 ** self.request.retries)
```

---

## 4. Service Architecture (Detail)

### 4.1 Auth Service

```
Responsibilities:
├── User registration (email + password, magic link)
├── Google OAuth2 (Workspace — Slides read scope)
├── Microsoft OAuth2 (Graph API — OneDrive/PowerPoint read scope)
├── JWT issuance and validation
├── Token refresh and secure storage
└── User account deletion (GDPR/privacy)
```

**Key Design Decisions:**
- OAuth tokens encrypted at rest with AES-256 via AWS KMS envelope encryption
- Refresh tokens stored in PostgreSQL (encrypted column), never sent to client
- Access tokens are short-lived (15 min); refresh via httpOnly cookie
- Token revocation endpoint wipes all stored tokens + synced deck data

### 4.2 Deck Ingestion Pipeline

This is the foundational infrastructure that enables all moat features.

```
                    Upload / Sync Trigger
                           │
                           ▼
                 ┌─────────────────────┐
                 │   Ingestion Gateway  │
                 │   (validates file,   │
                 │    creates deck ID)  │
                 └─────────┬───────────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
     ┌──────────────┐ ┌──────────┐ ┌──────────────┐
     │ PDF Parser   │ │ PPTX     │ │ Google/MS    │
     │ (PyMuPDF /   │ │ Parser   │ │ Sync Worker  │
     │  fitz)       │ │(python-  │ │ (OAuth API)  │
     │              │ │ pptx)    │ │              │
     └──────┬───────┘ └────┬─────┘ └──────┬───────┘
            │              │              │
            └──────────────┼──────────────┘
                           ▼
                 ┌─────────────────────┐
                 │  Slide Normalizer   │
                 │  (unified schema)   │
                 │                     │
                 │  Per slide:         │
                 │  - title            │
                 │  - body_text        │
                 │  - speaker_notes    │
                 │  - images[]         │
                 │  - charts[]         │
                 │  - slide_number     │
                 └─────────┬───────────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
     ┌──────────────┐ ┌──────────┐ ┌──────────────┐
     │ Vision Model │ │ Embedding│ │ Thumbnail    │
     │ (image/chart │ │ Generator│ │ Generator    │
     │  → text)     │ │ (Voyage) │ │ (Pillow/S3)  │
     └──────┬───────┘ └────┬─────┘ └──────┬───────┘
            │              │              │
            └──────────────┼──────────────┘
                           ▼
                 ┌─────────────────────┐
                 │   PostgreSQL        │
                 │   (decks, slides,   │
                 │    embeddings)      │
                 └─────────────────────┘
```

**Normalized Slide Schema:**
```python
from pydantic import BaseModel

class SlideImage(BaseModel):
    url: str                    # S3 key
    alt_text: str
    vision_description: str     # Claude Vision output

class SlideChart(BaseModel):
    chart_type: str             # bar, line, pie, etc.
    vision_description: str
    data_points: str            # structured extraction

class ParsedSlide(BaseModel):
    slide_number: int
    title: str
    body_text: str
    speaker_notes: str
    images: list[SlideImage] = []
    charts: list[SlideChart] = []
    embedding: list[float] = []  # vector embedding of all text content
```

**Performance Target:** 20-slide PPTX parsed in <30 seconds. Strategy:
- Parse text extraction synchronously (fast, <5s)
- Fan out vision model calls per image-heavy slide in parallel
- Embedding generation batched after all text is ready
- User can start practicing immediately after text extraction; vision descriptions backfill

### 4.3 Real-Time Session Service

The most latency-critical service. Manages live practice sessions.

```
┌──────────────────────────────────────────────────────────────────┐
│                      CLIENT (Browser)                            │
│                                                                  │
│  ┌────────────┐  ┌───────────────┐  ┌────────────────────────┐  │
│  │ Mic Capture │  │ Slide Display │  │ AI Question Overlay    │  │
│  │ (Web Audio) │  │ (Canvas/Img)  │  │ (Chat bubble + Audio)  │  │
│  └─────┬──────┘  └───────┬───────┘  └────────────┬───────────┘  │
│        │                 │                        ▲               │
│        │ audio chunks    │ slide_advance          │ question      │
│        │ (binary, 250ms) │ events                 │ events        │
│        ▼                 ▼                        │               │
│  ┌────────────────────────────────────────────────┴───────────┐  │
│  │              WebSocket Connection (FastAPI WS)              │  │
│  └────────────────────────────┬───────────────────────────────┘  │
└───────────────────────────────┼──────────────────────────────────┘
                                │
                                ▼
┌───────────────────────────────────────────────────────────────────┐
│                   SESSION SERVICE (Server)                         │
│                                                                   │
│  ┌──────────────────┐    ┌──────────────────────────────────┐    │
│  │  Audio Router     │    │  Session State Machine            │    │
│  │                   │    │                                    │    │
│  │  Receives 250ms   │    │  States:                          │    │
│  │  audio chunks     │    │  - IDLE                           │    │
│  │  Forwards to STT  │    │  - LISTENING (user speaking)      │    │
│  │  pipeline         │    │  - PROCESSING (generating Q)      │    │
│  └────────┬─────────┘    │  - QUESTIONING (AI asking)         │    │
│           │               │  - ANSWERING (user responding)     │    │
│           ▼               │  - PAUSED                         │    │
│  ┌──────────────────┐    └──────────────┬───────────────────┘    │
│  │  Deepgram        │                   │                        │
│  │  Streaming STT   │◄─────────────────►│                        │
│  │                   │   transcripts     │                        │
│  │  - Interim results│                   │                        │
│  │  - Final results  │                   │                        │
│  │  - Endpointing    │                   │                        │
│  └────────┬─────────┘                   │                        │
│           │                              │                        │
│           ▼                              ▼                        │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │               Analysis Pipeline                          │    │
│  │                                                          │    │
│  │  ┌────────────┐ ┌────────────┐ ┌──────────────────────┐ │    │
│  │  │ Filler     │ │ WPM        │ │ Silence / Energy     │ │    │
│  │  │ Detector   │ │ Calculator │ │ Analyzer             │ │    │
│  │  └────────────┘ └────────────┘ └──────────────────────┘ │    │
│  └──────────────────────────┬───────────────────────────────┘    │
│                             │                                     │
│                             ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │               Question Generation (Hot Path)             │    │
│  │                                                          │    │
│  │  1. User finishes slide → endpointing detected           │    │
│  │  2. Grab current slide content + user's transcript        │    │
│  │  3. Check pre-generated question cache (Redis)            │    │
│  │  4. If cache miss → Claude Sonnet (streaming)             │    │
│  │  5. Send question text + TTS audio to client              │    │
│  │                                                          │    │
│  │  Latency budget:                                          │    │
│  │  - Endpointing:     ~300ms                                │    │
│  │  - Cache check:      ~10ms                                │    │
│  │  - LLM (if needed): ~1200ms (streaming, first token)     │    │
│  │  - TTS:              ~400ms                                │    │
│  │  - Total:           <2000ms ✓                             │    │
│  └──────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────┘
```

**Question Pre-Generation Strategy (Critical for <2s latency):**
1. When a session starts, pre-generate 2-3 candidate questions per slide using Claude Sonnet
2. Store in Redis keyed by `session:{id}:slide:{n}:questions`
3. When user finishes a slide, serve from cache instantly
4. If user's actual speech reveals a new weak point not covered by cached questions, generate on-the-fly (streaming)
5. Background job continuously pre-generates for upcoming slides as user progresses

**Incremental Session Persistence:**
- Every 10 seconds: flush transcript buffer + metrics to PostgreSQL
- On slide advance: checkpoint full session state
- On disconnect: last checkpoint is recoverable (max 30s data loss per NFR)
- Redis pub/sub used for real-time metric updates to the client

### 4.4 AI Engine Service

Handles all LLM interactions. Isolated to manage rate limits, retries, and model routing.

```python
# AI Engine — Logical Components (app/services/ai/)

ai_engine/
├── question_generator/
│   ├── context_builder.py        # Assembles prompt from slide + transcript + persona
│   ├── question_deduplicator.py  # Vector similarity against past questions (pgvector)
│   ├── persona_adapter.py        # Adjusts tone/vocabulary per audience persona
│   └── red_team_escalator.py     # Maximum adversarial mode logic
│
├── answer_scorer/
│   ├── relevance_scorer.py       # Did they answer what was asked?
│   ├── completeness_scorer.py    # Did they fully address it?
│   ├── confidence_detector.py    # Hedging language, fillers in answer
│   └── ideal_answer_gen.py       # Framework generator for low-scoring answers
│
├── deck_scrutinizer/
│   ├── claim_validator.py        # Unsupported claims detection
│   ├── logic_gap_detector.py     # Slide-to-slide argument flow
│   ├── missing_slide_detector.py # Structural analysis by deck type
│   ├── data_source_flagger.py    # Unattributed statistics
│   └── narrative_flow_scorer.py  # problem → solution → evidence → ask
│
├── faq_generator/
│   ├── audience_questions.py     # Based on persona + deck content
│   └── pattern_matcher.py        # Questions frequently asked on similar decks
│
└── slide_rewriter/
    ├── message_strengthener.py   # 3 alternative versions per weak slide
    └── copy_optimizer.py         # Headline, body, key message variants
```

**Model Routing:**
| Task | Model | Mode | Max Latency |
|------|-------|------|-------------|
| Question generation (live) | Claude Sonnet 4.6 | Streaming | 1.2s to first token |
| Question pre-generation | Claude Sonnet 4.6 | Batch | 5s (background) |
| Answer scoring | Claude Sonnet 4.6 | Streaming | 2s |
| Deck scrutiny report | Claude Opus 4.6 | Async batch | 60s (background job) |
| Slide rewrite suggestions | Claude Opus 4.6 | Async batch | 30s (background job) |
| FAQ generation | Claude Sonnet 4.6 | Async | 10s (pre-session) |
| Vision (slides) | Claude Vision | Async batch | 10s per slide |

### 4.5 Delivery Analysis Service

Processes real-time transcript data to produce delivery metrics.

```python
from enum import Enum
from pydantic import BaseModel

class PaceFlag(str, Enum):
    TOO_SLOW = "too_slow"     # <120 WPM
    IDEAL = "ideal"           # 120-160 WPM
    TOO_FAST = "too_fast"     # >160 WPM

class TimelineEventType(str, Enum):
    FILLER = "filler"
    PACE_ANOMALY = "pace_anomaly"
    AI_QUESTION = "ai_question"
    SILENCE = "silence"

class OverallMetrics(BaseModel):
    total_duration_ms: int
    overall_wpm: float
    filler_word_count: dict[str, int]  # {"um": 12, "like": 8, ...}
    filler_percentage: float
    energy_score: int            # 0-100
    confidence_score: int        # 0-100 composite

class SlideMetrics(BaseModel):
    slide_number: int
    wpm: float
    filler_count: int
    duration_ms: int
    energy_score: int
    pace_flag: PaceFlag

class TimelineEvent(BaseModel):
    timestamp_ms: int
    event_type: TimelineEventType
    detail: str

class DeliveryMetrics(BaseModel):
    overall: OverallMetrics
    per_slide: list[SlideMetrics]
    timeline: list[TimelineEvent]
```

**Filler Word Detection:**
- Token-level classification on transcript output
- Context-aware: distinguishes "like" (filler) from "like" (comparison) using a lightweight classifier fine-tuned on presentation speech data
- Initially: rule-based with POS tagging (spaCy); upgrade to fine-tuned model when training data accumulates

**Energy Score Derivation:**
- Volume variance calculated from raw audio RMS values (Web Audio API sends RMS per chunk)
- Higher variance (dynamic range) = higher energy
- Combined with pace consistency for composite score

---

## 5. Data Architecture

### 5.1 Database Schema (PostgreSQL)

```sql
-- Core entities
users
├── id (UUID, PK)
├── email
├── name
├── created_at
├── subscription_tier (free | pro | team)
└── preferences (JSONB)

decks
├── id (UUID, PK)
├── user_id (FK → users)
├── title
├── deck_type (investor_pitch | sales_deck | conference_talk | internal_update | other)
├── source_type (upload_pdf | upload_pptx | google_slides | ms_powerpoint)
├── source_ref (Google file ID / OneDrive ID, nullable)
├── original_file_s3_key
├── parsing_status (pending | processing | ready | failed)
├── last_synced_at
├── created_at
├── is_deleted (soft delete for privacy compliance)
└── encryption_key_id (FK → KMS key reference)

slides
├── id (UUID, PK)
├── deck_id (FK → decks)
├── slide_number
├── title
├── body_text
├── speaker_notes
├── vision_descriptions (JSONB — image/chart descriptions)
├── thumbnail_s3_key
├── embedding (vector(1536)) -- pgvector
└── content_hash (for change detection on sync)

sessions
├── id (UUID, PK)
├── user_id (FK → users)
├── deck_id (FK → decks)
├── mode (slide_by_slide | full_run | weak_drill | red_team)
├── persona (skeptical_vc | friendly_client | hostile_cfo | technical_engineer | exec_sponsor)
├── question_frequency (relaxed | normal | intense)
├── started_at
├── ended_at
├── duration_ms
├── delivery_score (0-100)
├── content_score (0-100)
├── qa_score (0-100)
├── confidence_score (0-100, composite)
├── overall_wpm
├── filler_counts (JSONB)
├── transcript_s3_key
└── audio_s3_key (optional, if user opts to save)

session_slides
├── id (UUID, PK)
├── session_id (FK → sessions)
├── slide_id (FK → slides)
├── slide_number
├── wpm
├── filler_count
├── energy_score
├── confidence_score
├── duration_ms
└── pace_flag (too_slow | ideal | too_fast)

session_questions
├── id (UUID, PK)
├── session_id (FK → sessions)
├── slide_id (FK → slides)
├── question_text
├── question_type (evidence | assumption | clarification | followup)
├── user_answer_text
├── relevance_score (0-100)
├── completeness_score (0-100)
├── confidence_markers (JSONB)
├── ideal_answer_framework (text)
├── user_rating (thumbs_up | thumbs_down | null)
├── asked_at_ms (timestamp within session)
└── answered_at_ms

scrutiny_reports
├── id (UUID, PK)
├── deck_id (FK → decks)
├── generated_at
├── narrative_flow_score (0-100)
└── report_data (JSONB — structured per-slide issues)

scrutiny_issues
├── id (UUID, PK)
├── report_id (FK → scrutiny_reports)
├── slide_id (FK → slides)
├── dimension (unsupported_claim | logic_gap | missing_slide | data_source | narrative)
├── severity (high | medium | low)
├── description
├── suggested_fix
└── rewrite_suggestions (JSONB, nullable — array of 3 alternatives)

faq_lists
├── id (UUID, PK)
├── deck_id (FK → decks)
├── persona
├── questions (JSONB — array of { question, covered_in_deck: bool })
└── generated_at
```

### 5.2 Caching Strategy (Redis)

```
Purpose                          Key Pattern                              TTL
──────────────────────────────────────────────────────────────────────────────
Live session state               session:{id}:state                       2h
Pre-generated questions          session:{id}:slide:{n}:questions         2h
Active transcript buffer         session:{id}:transcript                  2h
Deck parsed content (hot)        deck:{id}:slides                         24h
User's recent session scores     user:{id}:recent_scores                  1h
Rate limit counters              ratelimit:{user_id}:{endpoint}           1min
```

### 5.3 File Storage (S3)

```
Bucket: slidewise-data-{env}
├── decks/
│   ├── {deck_id}/original.{pdf|pptx}        # Original upload
│   └── {deck_id}/thumbnails/slide_{n}.webp   # Generated thumbnails
├── sessions/
│   ├── {session_id}/transcript.json          # Full timestamped transcript
│   └── {session_id}/audio.webm               # Optional audio recording
└── exports/
    └── {session_id}/summary.pdf              # Exported session summaries
```

**Encryption:** S3 SSE-KMS with per-deck keys. Deck deletion triggers key destruction.

---

## 6. Real-Time Audio Pipeline (Detail)

```
Browser                          Server                        External
───────                          ──────                        ────────

MediaRecorder
(WebM/Opus, 250ms chunks)
    │
    │ binary WebSocket frames
    ▼
                        Audio Router
                            │
                ┌───────────┼───────────┐
                ▼           ▼           ▼
          Deepgram      RMS/Volume   Chunk Buffer
          Streaming     Analyzer     (for replay)
          STT               │
            │               │
            │ transcript    │ energy metrics
            ▼               ▼
                    Merge & Analyze
                        │
            ┌───────────┼───────────────┐
            ▼           ▼               ▼
        Filler      WPM Calc      Endpointing
        Detector                  Detection
            │           │               │
            └───────────┼───────────────┘
                        │
                        ▼
              Session State Machine
              (triggers question gen
               on slide completion)
```

**Audio Format:** WebM/Opus at 16kHz mono — optimal for speech recognition, minimal bandwidth (~16kbps).

**Endpointing (detecting user finished speaking):**
- Deepgram's built-in endpointing (1.5s silence → `speech_final`)
- Combined with slide advance event (user clicks next → immediate trigger)
- Configurable: user can manually trigger "I'm done with this slide"

---

## 7. Persona System Architecture

```python
from pydantic import BaseModel, Field

class PromptModifiers(BaseModel):
    tone: str                           # e.g., "skeptical and data-driven"
    vocabulary: str                     # e.g., "financial terminology, ROI-focused"
    hostility_level: int = Field(ge=1, le=5)  # 1-5 scale
    domain_knowledge: str               # e.g., "deep financial modeling expertise"
    follow_up_aggression: int = Field(ge=1, le=5)  # How hard they press on weak answers
    pace_preference: str                # e.g., "impatient, wants concise answers"

class AudiencePersona(BaseModel):
    id: str
    name: str
    description: str
    example_questions: list[str]        # Shown at selection time
    prompt_modifiers: PromptModifiers

# V1 Personas (hardcoded, tuned through prompt engineering)
PERSONAS: list[AudiencePersona] = [
    AudiencePersona(
        id="skeptical_vc",
        name="Skeptical VC",
        description="Challenges assumptions, wants data, fast-paced",
        example_questions=["What's your source for that TAM figure?", ...],
        prompt_modifiers=PromptModifiers(
            tone="skeptical, data-driven, time-pressured",
            hostility_level=4,
            domain_knowledge="startup metrics, fundraising, market sizing",
            follow_up_aggression=4,
            vocabulary="VC terminology, unit economics, runway",
            pace_preference="impatient, wants concise answers",
        ),
    ),
    # ... friendly_client, hostile_cfo, technical_engineer, exec_sponsor
]
```

**Red Team Mode** applies a global override:
- `hostilityLevel: 5`
- `followUpAggression: 5`
- Additional prompt: "Challenge every claim. Do not accept vague answers. Follow up until the presenter provides concrete evidence or admits the gap."

---

## 8. Security Architecture

```
┌──────────────────────────────────────────────────┐
│                 Security Layers                   │
│                                                   │
│  Transport    │ TLS 1.3 everywhere               │
│  Auth         │ JWT (short-lived) + refresh token │
│  API          │ Rate limiting per user/tier       │
│  Data at rest │ AES-256 via AWS KMS              │
│  Files        │ S3 SSE-KMS, per-deck keys        │
│  OAuth tokens │ Encrypted column in PostgreSQL    │
│  Secrets      │ AWS Secrets Manager               │
│  Deletion     │ Hard delete + KMS key destroy     │
│  Audit        │ All deck access logged            │
│  AI training  │ Explicit opt-out; no data used    │
│               │ for model training               │
└──────────────────────────────────────────────────┘
```

**Privacy-First Design:**
- Upload screen shows explicit notice: "Your deck is encrypted at rest and not used to train any AI model."
- One-click deck deletion: removes S3 objects + DB records + destroys encryption key
- "Practice without saving" mode: session data exists only in memory, never persisted
- OAuth scopes request minimum: Google `presentations.readonly`, Microsoft `Files.Read`

---

## 9. Scalability & Performance

### Latency Budgets

| Operation | Target | Strategy |
|-----------|--------|----------|
| App load (web) | <2s | CDN, SSR, code splitting |
| Deck parse (20 slides) | <30s | Parallel vision calls, progressive loading |
| AI question (live) | <2s | Pre-generation cache + streaming LLM |
| Transcript availability | <5s | Incremental persistence, final assembly on session end |
| STT latency | <300ms | Deepgram streaming (interim results) |

### Scaling Strategy

```
                Load Balancer (ALB)
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
     ┌─────────┐ ┌─────────┐ ┌─────────┐
     │ Session  │ │ Session  │ │ Session  │   ← Horizontally scaled
     │ Server 1 │ │ Server 2 │ │ Server 3 │     (sticky sessions via
     └─────────┘ └─────────┘ └─────────┘      ALB + Redis pub/sub)
          │           │           │
          └───────────┼───────────┘
                      │
              Redis Cluster
              (pub/sub + cache)
```

- **Session servers** scale horizontally; ALB sticky sessions + Redis pub/sub for cross-node messaging
- **Ingestion workers** scale independently via Celery concurrency (prefork/gevent)
- **AI Engine** calls are externalized (Anthropic API) — scaling is API-tier dependent
- **Database** read replicas for dashboard/progress queries; primary for writes

---

## 10. Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                    AWS Account                       │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  VPC                                          │   │
│  │                                               │   │
│  │  ┌─────────────┐    ┌─────────────────────┐  │   │
│  │  │ Public       │    │ Private Subnet       │  │   │
│  │  │ Subnet       │    │                      │  │   │
│  │  │              │    │  ECS Fargate              │  │   │
│  │  │  ALB         │───▶│  ├── fastapi-api          │  │   │
│  │  │  CloudFront  │    │  ├── fastapi-ws (session)  │  │   │
│  │  │              │    │  ├── celery-worker          │  │   │
│  │  │              │    │  └── celery-beat            │  │   │
│  │  │              │    │                      │  │   │
│  │  │              │    │  RDS PostgreSQL       │  │   │
│  │  │              │    │  ElastiCache Redis    │  │   │
│  │  └─────────────┘    └─────────────────────┘  │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  S3 (deck storage, static assets)                    │
│  CloudFront (CDN)                                    │
│  Secrets Manager                                     │
│  KMS (encryption keys)                               │
│  CloudWatch / Datadog (monitoring)                   │
└─────────────────────────────────────────────────────┘
```

---

## 11. API Design (Key Endpoints)

### REST API (FastAPI Routers)

All endpoints auto-documented at `/docs` (Swagger UI) and `/redoc` (ReDoc).

```
Auth — app/routers/auth.py
  POST   /api/auth/register
  POST   /api/auth/login
  POST   /api/auth/oauth/google
  POST   /api/auth/oauth/microsoft
  DELETE /api/auth/oauth/{provider}           # Revoke + delete synced data

Decks — app/routers/decks.py
  POST   /api/decks/upload                    # Multipart file upload (UploadFile)
  POST   /api/decks/sync/google               # Initiate Google Slides sync
  POST   /api/decks/sync/microsoft            # Initiate MS PowerPoint sync
  GET    /api/decks                           # List user's decks
  GET    /api/decks/{deck_id}                 # Deck detail + slides
  GET    /api/decks/{deck_id}/slides          # All parsed slides
  DELETE /api/decks/{deck_id}                 # Full deletion (files + data + keys)
  POST   /api/decks/{deck_id}/refresh         # Re-sync from source

Scrutiny — app/routers/scrutiny.py
  GET    /api/decks/{deck_id}/scrutiny        # Get scrutiny report
  POST   /api/decks/{deck_id}/scrutiny/regenerate
  GET    /api/decks/{deck_id}/faq             # Pre-session FAQ list
  PATCH  /api/decks/{deck_id}/faq/{question_id}  # Mark question as "covered"

Sessions — app/routers/sessions.py
  POST   /api/sessions                        # Create session (returns session ID)
  GET    /api/sessions/{session_id}           # Session detail + metrics
  GET    /api/sessions/{session_id}/transcript  # Full transcript
  GET    /api/sessions/{session_id}/questions   # All Q&A pairs with scores
  POST   /api/sessions/{session_id}/questions/{question_id}/rate  # Thumbs up/down

Progress — app/routers/progress.py
  GET    /api/decks/{deck_id}/progress        # Per-deck progress chart data
  GET    /api/decks/{deck_id}/heatmap         # Weakness heatmap data
  GET    /api/users/me/dashboard              # Cross-deck summary

Exports — app/routers/exports.py
  GET    /api/sessions/{session_id}/export/pdf  # Download session summary as PDF
  GET    /api/decks/{deck_id}/scrutiny/export/pdf

WebSocket — app/routers/ws.py
  WS     /ws/session/{session_id}             # Real-time practice session
```

### WebSocket Protocol (FastAPI native)

Connection: `ws://<host>/ws/session/{session_id}?token=<jwt>`
Text frames carry JSON events; binary frames carry audio chunks.

```
Client → Server (text frames — JSON):
  {"event": "session.start", "mode": "slide_by_slide", "persona": "skeptical_vc", "question_frequency": "normal"}
  {"event": "slide.advance", "slide_number": 5}
  {"event": "slide.select", "slide_number": 3}
  {"event": "session.pause"}
  {"event": "session.resume"}
  {"event": "session.end"}

Client → Server (binary frames):
  Raw audio bytes (WebM/Opus, 250ms chunks)

Server → Client (text frames — JSON):
  {"event": "transcript.interim", "text": "...", "slide_number": 5}
  {"event": "transcript.final", "text": "...", "slide_number": 5, "timestamp_ms": 42000}
  {"event": "metrics.update", "wpm": 145, "filler_count": 3, "energy_score": 72}
  {"event": "question.ask", "question_id": "uuid", "text": "...", "audio_url": "...", "question_type": "evidence"}
  {"event": "question.score", "question_id": "uuid", "relevance": 85, "completeness": 70, "confidence": 90}
  {"event": "session.checkpoint", "saved_up_to_ms": 120000}
  {"event": "session.error", "code": "stt_timeout", "message": "..."}
  {"event": "session.complete", "summary_url": "/api/sessions/{id}"}

Server → Client (binary frames):
  TTS audio bytes for AI questions (when audio mode enabled)
```

---

## 12. Phase 1 MVP — Implementation Priorities

### Month 1: Foundation
- [ ] Project scaffolding (Next.js frontend + FastAPI backend + PostgreSQL + Redis)
- [ ] FastAPI project structure (routers, services, models, schemas, dependencies)
- [ ] SQLAlchemy models + Alembic migrations
- [ ] Auth service (email/password + Google OAuth via Authlib)
- [ ] Deck upload + PDF/PPTX parsing pipeline (PyMuPDF + python-pptx)
- [ ] Celery worker setup for async deck processing
- [ ] Slide normalization and storage
- [ ] Basic slide viewer UI

### Month 2: Core Practice Loop
- [ ] WebSocket session infrastructure
- [ ] Deepgram STT integration
- [ ] Filler word detection + WPM tracking
- [ ] Slide-by-slide practice mode
- [ ] AI question generation (Claude Sonnet, basic prompts)
- [ ] TTS for AI questions (ElevenLabs)
- [ ] Session transcript assembly

### Month 3: Intelligence + Polish
- [ ] Full run-through mode + weak slide drill
- [ ] Audience persona system (5 personas)
- [ ] Answer quality scoring
- [ ] Deck scrutiny engine (Claude Opus, async)
- [ ] FAQ generator
- [ ] Post-session summary + per-deck progress charts
- [ ] Weakness heatmap
- [ ] Confidence score computation
- [ ] Privacy controls (delete, encryption notices)
- [ ] Performance optimization (question pre-generation, latency tuning)

### Month 4-6: Extended Phase 1
- [ ] Microsoft OAuth + PowerPoint sync
- [ ] Red Team Mode
- [ ] Slide rewrite suggestions
- [ ] Mobile PWA
- [ ] Question quality feedback loop (thumbs up/down → prompt tuning)

---

## 13. Key Technical Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| AI question latency >2s under load | Core UX degradation | Pre-generate questions at session start; Redis cache; streaming responses; fallback to cached generic questions |
| Question quality (irrelevant/obvious) | User trust erosion | Thumbs up/down from day 1; weekly prompt tuning cycles; question deduplication via embeddings |
| Deepgram STT accuracy on accented speech | Incorrect filler detection, bad WPM | Offer Whisper as fallback; allow user to correct transcript; confidence thresholds |
| Large deck parsing timeout | User abandonment | Progressive loading (text first, vision async); show partial results; max 100 slides |
| OAuth token management complexity | Auth failures, data loss | Automated refresh; graceful degradation; clear re-auth prompts |
| Confidential deck trust | User won't upload | Visible encryption indicators; "practice without saving" mode; one-click delete; SOC 2 roadmap |
| WebSocket disconnections | Session data loss | 10s checkpoint intervals; auto-reconnect with state recovery; max 30s data loss |

---

## 14. Monitoring & Observability

```
Key Metrics (Datadog Dashboards):
├── Latency
│   ├── p50/p95/p99 question generation latency
│   ├── STT transcript delivery latency
│   ├── Deck parsing duration
│   └── API response times
├── Reliability
│   ├── WebSocket connection success rate
│   ├── Session completion rate (vs. abandoned)
│   ├── AI engine error rate
│   └── STT accuracy (sampled)
├── Business
│   ├── Sessions per user per week
│   ├── Deck upload volume
│   ├── Question thumbs up/down ratio
│   └── Feature usage (modes, personas, scrutiny views)
└── Infrastructure
    ├── ECS task CPU/memory
    ├── Redis memory usage
    ├── PostgreSQL connection pool
    └── S3 storage growth
```

---

*This architecture is designed to support the Phase 1 MVP (3-month build) while providing clear extension points for Phase 2 (team features, video analysis) and Phase 3 (CRM integration, enterprise). The critical path is the real-time session loop — audio capture → STT → analysis → question generation → TTS — which must meet the <2-second latency target from day one.*
