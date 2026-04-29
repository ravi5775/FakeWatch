# FakeWatch: Neural Engine Fake News Detector
**Project Report**

## 1. Abstract
The **FakeWatch** project is a full-stack, AI-powered application designed to detect and flag fabricated news articles and misleading text. Leveraging a robust machine learning pipeline and a highly stylized, futuristic user interface, the system analyzes text patterns, semantic combinations, and word frequencies to provide a probabilistic determination of content authenticity. 

## 2. Project Overview
With the proliferation of misinformation, FakeWatch serves as an automated verification tool. The application is composed of two primary components:
1. **Frontend**: A React-based web application with a "Cyberpunk / Synthetic Intelligence" visual identity, designed to look like a high-tech terminal dashboard.
2. **Backend**: A FastAPI server that hosts the trained machine learning model, exposing endpoints to process text and return confidence scores in real-time.

## 3. Technology Stack

### 3.1. Frontend Architecture
* **Framework**: React 18 with TypeScript and Vite for rapid development and optimized builds.
* **Styling**: Tailwind CSS, utilizing custom tokens for a deep space / matrix-green color palette.
* **UI/UX Paradigm**: Glassmorphism combined with sharp-edged "terminal" components. 
* **Routing**: `react-router-dom` for navigating between the main analysis dashboard and the system architecture documentation.
* **Icons**: `lucide-react` for scalable vector iconography.

### 3.2. Backend Architecture
* **Server**: Python with FastAPI and Uvicorn, chosen for its high performance and automatic interactive API documentation.
* **CORS Middleware**: Configured to securely accept requests from the frontend client.

### 3.3. Machine Learning Pipeline
* **Library**: `scikit-learn`, `pandas`, `numpy`.
* **Feature Extraction**: TF-IDF (Term Frequency-Inverse Document Frequency) Vectorization. This technique transforms raw text into a matrix of TF-IDF features, identifying words that are highly descriptive of fake or real news.
* **Classification Model**: Logistic Regression. Chosen for its interpretability, speed, and strong baseline performance on text classification tasks.
* **Dataset Aggregation**: Trained on combined datasets (including Kaggle Fake/Real News, WELFake, and LIAR datasets) to ensure model generalization and robustness against concept drift.

## 4. User Interface & Experience
The application recently underwent a massive design overhaul, moving from a standard dark mode to a **"Synthetic Intelligence" Matrix/Cyberpunk Aesthetic**:
* **Color Palette**: Deep black background (`#050505`), pure neon green accents (`#00FF41`), and aggressive crimson alerts (`#FF2D55`).
* **Typography**: "Space Grotesk" for headers and standard monospace fonts for data readouts.
* **Key Components**:
    * **Input Buffer**: A glowing, terminal-like text area where users paste news excerpts.
    * **Execution Feedback**: Laser-scan animations (`animate-scan`) mimic neural processing during analysis.
    * **Result HUD**: Outputs probability charts with sharp borders and `SYS.ANALYSIS.RESULT` tags.
    * **System Logs**: A history panel that tracks recent scans with timestamps and system confidence scores.

## 5. Core Features
1. **Real-time Neural Analysis**: Users can paste up to 5,000 characters of text for instant analysis.
2. **Confidence Scoring**: The model doesn't just return binary (Fake/Real) labels, but provides probability percentages for both authentic and fabricated likelihoods.
3. **Session Logging**: A persistent history panel allows users to view and reload previous text analyses during their active session.
4. **Interactive Architecture Documentation**: An 'About' page specifically designed as a "System Architecture" blueprint, explaining the underlying technology to users.

## 6. Implementation Details

### 6.1 Prediction Flow
1. **Input**: User pastes text into the React frontend and clicks "Execute Analysis".
2. **Request**: An asynchronous Axios request is sent to the FastAPI `/predict` endpoint.
3. **Preprocessing**: The backend cleans the text (removing special characters, standardizing case) and passes it to the pre-loaded TF-IDF vectorizer.
4. **Inference**: The transformed vector is fed into the Logistic Regression model.
5. **Response**: The model outputs probability scores. The backend structures this into a JSON payload containing the label and confidence levels.
6. **Rendering**: The frontend parses the JSON and renders the neon-lit Result Card.

### 6.2 Health Checks
The system includes a continuous polling mechanism to verify backend availability. The frontend displays `SYS.STATUS: ONLINE` when connected, or `SYS.STATUS: OFFLINE` when the Uvicorn server is unreachable.

## 7. Future Enhancements
* **Web Scraping Integration**: Allow users to paste a URL instead of raw text. The backend would scrape the article body automatically.
* **Deep Learning Upgrade**: Transition from Logistic Regression to a Transformer-based architecture (e.g., fine-tuned BERT/RoBERTa) for superior contextual understanding of long-form articles.
* **Database Persistence**: Implement a PostgreSQL database to store scan histories permanently across user sessions via user authentication.
* **Explainable AI (XAI)**: Highlight specific words or sentences in the text input that contributed most significantly to the "Fake" or "Real" classification score.

## 8. Conclusion
FakeWatch successfully demonstrates the integration of traditional Machine Learning with a modern, high-performance web stack. By wrapping complex probabilistic models in an engaging, gamified, and highly stylized user interface, the application makes fact-checking an interactive and visually stunning experience.
