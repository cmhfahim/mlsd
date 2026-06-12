# Hybrid NIDS — Full Project Speech

---

## Opening

This project is a **Hybrid Network Intrusion Detection System**, or NIDS for short. It is a real-time, AI-powered security platform that classifies network traffic into one of **15 categories** — either benign (normal) or one of 14 known cyber-attack types. The system fuses two independent machine learning pipelines — a **flow-level ensemble** and a **deep packet inspection CNN** — into a single hybrid decision engine, deployed as a full-stack web application.

---

## Project Structure

The project is split into two top-level directories:

```
mlsd_sys_deploy/
├── backend/          ← FastAPI Python server + ML models
│   ├── app.py
│   ├── requirements.txt
│   ├── models/
│   │   ├── lgbm_final.pkl
│   │   ├── random_forest_final.pkl
│   │   └── cnn_nids_saved_model.keras
│   └── feature_store/
│       └── logs.csv
└── frontend/         ← Next.js TypeScript web UI
    └── app/
        ├── page.tsx
        ├── layout.tsx
        ├── globals.css
        └── features/
            └── page.tsx
```

There is no database, no authentication layer, and no cloud dependency. Everything runs locally — making this a self-contained, reproducible research and demonstration platform.

---

## Backend — The Intelligence Engine

### Technology

The backend is built with **FastAPI**, a modern Python web framework. It is started via Uvicorn and listens on port 8080. CORS is fully open to allow the frontend running on localhost to communicate with it without restrictions.

### Model Loading (Lifespan)

When the server starts, it uses FastAPI's `lifespan` context manager to load all three machine learning models **once into memory** before accepting any requests. This avoids the massive overhead of loading large model files (totalling over 160 MB combined) on every request. The three models loaded are:

1. `lgbm_final.pkl` — a trained LightGBM classifier (~10 MB)
2. `random_forest_final.pkl` — a trained Random Forest classifier (~122 MB)
3. `cnn_nids_saved_model.keras` — a 1D Convolutional Neural Network (~37 MB)

### Input Schema

The `/predict` POST endpoint accepts a JSON body with exactly two fields:

- `flow_features` — a list of **78 floating-point numbers**, representing statistical properties of a network flow
- `packet_features` — a list of **1500 integers** (byte values 0–255), representing the raw payload of the first packet in that flow

### The Prediction Pipeline

When a request arrives, the backend runs the following steps:

**Step 1 — Flow Model Inference:**
The 78 flow features are passed through both the LightGBM and Random Forest classifiers. Each model outputs a probability vector of 15 classes. These are fused using a **weighted average**:

```
flow_probs = 0.4 × LightGBM_probs + 0.6 × RandomForest_probs
```

Random Forest is weighted higher because it generally shows better calibration on this dataset.

**Step 2 — Packet Model Inference:**
The 1500 packet bytes are reshaped into a tensor of shape `(1, 1500, 1)` and passed through the **1D CNN**. The CNN outputs a 15-class probability vector based on the raw byte sequence patterns it detects in the payload.

**Step 3 — Hybrid Fusion:**
The two probability vectors are combined into a final hybrid score:

```
hybrid_probs = 0.68 × flow_probs + 0.32 × packet_probs
```

Flow models are weighted higher because flow features carry stronger statistical discriminative power across all 15 classes. The CNN is a complementary signal, especially effective for catching byte-level attack signatures like Heartbleed and Infiltration.

**Step 4 — Normalization and Decision:**
The hybrid probability vector is L1-normalized (divided by its sum to ensure it sums to 1), and the class with the highest probability is selected as the final prediction.

**Step 5 — Response:**
The API returns:
```json
{
  "prediction": 8,
  "probabilities": [0.238, 0.001, ..., 0.366, 0.322, ...]
}
```

### Feature Store

Every request is logged to `feature_store/logs.csv`. Each row records:
- A Unix timestamp
- The raw flow features (as a string)
- The raw packet features (as a string)

This acts as an **audit trail and retraining dataset accumulator**. Over time, real-world inputs submitted through the UI are preserved for future model fine-tuning or analysis.

---

## The Models in Detail

### LightGBM (40% flow weight)

LightGBM is a gradient-boosted decision tree algorithm. It was trained on the **CICIDS2017 dataset** — a benchmark cybersecurity dataset containing labelled network flows captured in a realistic network environment. The model uses **feature selection via SelectFromModel** and **StandardScaler normalization** as part of its pipeline, meaning the raw 78 input features are automatically preprocessed before inference.

LightGBM excels at handling high-dimensional tabular data efficiently and is particularly good at detecting DDoS, DoS, and PortScan attacks where flow-level statistics differ sharply from benign traffic.

### Random Forest (60% flow weight)

Random Forest is an ensemble of decision trees that votes on the class. It was also trained on CICIDS2017 and uses the same preprocessing pipeline. Its higher fusion weight reflects its better probability calibration on this dataset — meaning its output probabilities are more reliable and better-distributed across the 15 classes.

### 1D CNN (32% packet weight)

The CNN processes raw packet bytes as a 1-dimensional signal — essentially treating a network packet like an audio waveform. The architecture uses convolutional filters that learn local byte patterns (such as specific protocol header bytes, TLS handshake fields, or shellcode NOP sleds) and outputs a 15-class probability distribution.

A key empirical finding from testing: the CNN assigns **near-100% confidence to the Infiltration class (Class 9)** when the input packet consists uniformly of byte value 50 — confirming that the model has learned specific low-level byte signatures from its training data. This makes it a powerful complement to the flow-level models for detecting payload-carrying attacks.

---

## The 15 Attack Classes

The system can classify traffic into these 15 categories:

| Class | Label | Description |
|---|---|---|
| 0 | BENIGN | Normal, legitimate traffic |
| 1 | Bot | Automated botnet communication |
| 2 | DDoS | Distributed Denial of Service flood |
| 3 | DoS GoldenEye | HTTP-layer DoS using GoldenEye tool |
| 4 | DoS Hulk | High-rate HTTP GET flood using Hulk tool |
| 5 | DoS Slowhttptest | Slow HTTP headers DoS |
| 6 | DoS slowloris | Connection exhaustion DoS |
| 7 | FTP-Patator | FTP brute-force credential attack |
| 8 | Heartbleed | OpenSSL TLS heartbeat overflow exploit |
| 9 | Infiltration | Internal network infiltration / shellcode |
| 10 | PortScan | Reconnaissance via sequential port probing |
| 11 | SSH-Patator | SSH brute-force credential attack |
| 12 | Web Attack – Brute Force | HTTP login brute force |
| 13 | Web Attack – SQL Injection | SQLi payload in HTTP request |
| 14 | Web Attack – XSS | Cross-site scripting payload injection |

### How Each Attack Type Manifests in Features

- **DDoS/DoS attacks** produce extremely high `Flow Bytes/s`, `Flow Packets/s`, and very short `Flow Duration` with massive `Fwd Packet` counts and near-zero `Bwd Packets`.
- **Patator (brute force) attacks** show many short-duration flows on specific ports (21 for FTP, 22 for SSH), with repetitive connection attempts and zero successful handshakes.
- **Heartbleed** is identified by abnormal TLS session lengths, specific window size patterns (`29200`), and anomalous inter-arrival timing — plus the specific TLS heartbeat byte sequence in the packet payload.
- **Infiltration** is detected through high-entropy, unusual payload byte distributions not seen in normal traffic.
- **Web Attacks** (SQLi, XSS, Brute Force) are identified from HTTP-port flows with specific timing patterns and from the literal byte content of injected payloads in the packet data.
- **PortScan** is characterized by many single-packet flows across many destination ports, each with only a SYN flag and no response.

---

## Classification Confidence

The output of this system is not just a label — it is a **full 15-dimensional probability vector**. This is critical for real-world use because:

- A high-confidence prediction (e.g., 95% Heartbleed) is very different from a borderline prediction (e.g., 37% Heartbleed, 32% Infiltration).
- The UI displays **all 15 class probabilities** sorted from highest to lowest, with color-coded bar charts showing each class's confidence level.
- The system highlights the **selected prediction** (argmax class) in blue, while showing surrounding classes to give the analyst full situational awareness.
- **Inference latency** is also displayed in milliseconds, giving a sense of real-time performance.

This means a security analyst using the system can see not just "this is an attack" but "the model is 87% sure this is a Heartbleed attempt and 10% thinks it could be Infiltration."

---

## Frontend — The Detection Console

### Technology

The frontend is a **Next.js 14** application written in **TypeScript**, using the App Router architecture. It is styled with **Tailwind CSS** utility classes and rendered client-side.

### Pages

**Page 1: Detection Console (`/`)**

This is the main operational interface. It is split into a two-column layout:

**Left Panel — Traffic Vector Inputs:**
- Two preset buttons: **Load Normal Preset (BENIGN)** and **Load Attack Preset (Malicious)**
- Clicking a preset loads pre-built, model-verified flow and packet data. The attack preset randomly selects from 4 verified variations: Heartbleed, Infiltration, FTP-Patator brute force, and DoS Hulk HTTP flood.
- A **Flow Features** textarea accepts 78 comma-separated numbers
- A **Packet Features** textarea accepts 1500 comma-separated integers
- Live item counters show how many values are currently entered
- A **Run Model Ensemble Detection** button submits the data to the backend

**Right Panel — Threat Analysis Output:**
- A large alert block shows whether traffic is **Clean (BENIGN)** or **Threat Detected**, with the specific threat name
- Attack detections pulse and animate to draw attention
- **Classification Confidence** section shows all 15 classes as sorted probability bars — the predicted class highlighted in blue, BENIGN always in green, others in grey
- **Inference latency** is shown in milliseconds in the top-right corner

**Page 2: Features Reference (`/features`)**

This is a static documentation page that serves as a reference guide for users submitting custom features. It contains:
- A filterable table of all **78 flow features** with names, descriptions, and categories (Basic, Timing, Flags, Packet Length, etc.)
- A colour-coded category legend
- Packet payload documentation: input shape `(1, 1500, 1)`, value range 0–255, and a byte position layout table explaining what each byte range (IP header, TCP header, application data, payload) typically contains
- A **Model Ensemble Architecture** section showing the three models, their fusion weights, and the hybrid formula

### State Management

The frontend uses React `useState` hooks to manage:
- `flowFeatures` / `packetFeatures` — the raw textarea input strings
- `result` — the JSON response from the backend
- `loading` — disables the submit button during inference
- `error` — displays validation or network errors
- `inferenceTime` — milliseconds elapsed from request send to response received
- `mounted` — prevents hydration mismatch on server-side render

---

## End-to-End Flow Summary

```
User clicks "Load Attack Preset"
    → Frontend generates verified flow + packet byte arrays
    → User clicks "Run Model Ensemble Detection"
    → Frontend validates input (78 flow features, exactly 1500 packet bytes)
    → POST /predict sent to FastAPI backend on port 8080
    → Backend runs LightGBM + Random Forest on flow features
    → Backend runs 1D CNN on packet bytes
    → Hybrid fusion: 0.68 × flow + 0.32 × packet, normalized
    → Returns { prediction: 8, probabilities: [...] }
    → Features logged to feature_store/logs.csv
    → Frontend displays threat alert + 15-class confidence bars + latency
```

---

## Conclusion

This Hybrid NIDS represents the convergence of classical machine learning and deep learning for cybersecurity. By combining the interpretability and statistical power of tree-based flow models with the pattern-recognition capability of a raw-byte CNN, the system achieves multi-class threat classification that neither approach alone could reliably deliver. The full-stack deployment — from a FastAPI server to a polished Next.js console — makes this a complete, demonstrable, end-to-end security intelligence platform.
