# 🚀 DevGlance

[![GitHub repo](https://img.shields.io/badge/GitHub-DevGlance-blue?style=for-the-badge&logo=github)](https://github.com/arya-manohar-16/DevGlance)
[![Frontend Deployment](https://img.shields.io/badge/Frontend-Vercel-black?style=for-the-badge&logo=vercel)](https://github.com/arya-manohar-16/DevGlance)
[![Backend Deployment](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render)](https://github.com/arya-manohar-16/DevGlance)

**DevGlance** is a powerful, full-stack collaborative coding platform designed to bridge the gap between solo algorithmic practice and real-time technical interviews. Whether you are prepping for coding interviews, pair-programming with friends, or teaching someone how to code, DevGlance provides a seamless, interactive workspace equipped with live video, chat, and instant code execution.

---

## ✨ Key Features

### 🔹 The Practice Hub (Solo Workspace)
* **Algorithmic Problem Solving:** A clean, distraction-free environment to practice coding challenges.
* **Multi-Language Support:** Write, test, and execute code in multiple programming languages (including C++).
* **Curated Problem Set:** Currently features an initial test suite of 5 core problems, with an expanding library on the roadmap.
* **Fully Customizable UI:** Built using **React Resizable Panels**, allowing users to drag, resize, and customize their workspace layout to their exact preference.

### 🔹 Live Collaborative Workspace (Interviews & Peer Learning)
* **Real-Time Synchronized Editor:** Pair program with zero latency. Changes made by one user are instantly reflected on the other's screen, making it easy to debug and correct code collaboratively.
* **Integrated Video & Live Chat:** Powered by the **Stream SDK**, users can communicate face-to-face and via text without ever leaving the coding environment.
* **In-Room Problem & Language Selection:** Interviewers or study partners can dynamically select challenges and switch programming languages directly inside the live session.
* **Shared Code Execution:** Run code collaboratively and view compiler outputs, errors, and test results in real time on both screens.
* **Versatile Use Cases:** Optimized for technical mock interviews, peer-to-peer study sessions, and mentoring/teaching programming concepts live.

---

## 🛠️ Tech Stack & Architecture

### **Frontend**
* **UI Framework / Styling:** [Daisy UI](https://daisyui.com/) (Tailwind CSS) for a clean, modern, and responsive interface.
* **Layout Management:** `react-resizable-panels` for drag-and-drop workspace customization.
* **HTTP Client:** **Axios** for clean and reliable client-server communication.
* **Deployment:** Hosted on **Vercel** for optimal edge performance and speed.

### **Backend & Real-Time Communication**
* **Real-Time Sync:** **Socket.io** handles bidirectional communication, syncing editor typing states instantly across connected clients.
* **Code Execution:** Webhooks integrated with an online compiler API to compile and execute multi-language code on the fly.
* **Video & Chat:** **Stream SDK** integration for high-definition, low-latency video conferencing and messaging.
* **Deployment:** Backend services hosted on **Render**.

### **Authentication, Database & Event Middleware**
* **Authentication:** **Clerk** ensures secure user onboarding, login, and session management.
* **Event-Driven Middleware:** **Inngest** acts as the asynchronous backbone of the application. It listens for authentication and web events, orchestrating data synchronization smoothly between Clerk, the Stream SDK, and the primary database.

---

## 📐 Data Flow & Architecture Highlights

```text
[ Client / Vercel ] <--- (Axios / Socket.io) ---> [ Backend / Render ]
       |                                                 |
       +---> [ Clerk Auth ]                              +---> [ Online Compiler API ]
       |          |                                      |
       |    (Webhook Event)                              +---> [ Socket Sync Engine ]
       |          v
       +---> [ Inngest Middleware ] ---> [ Database ] & [ Stream SDK User Sync ]
