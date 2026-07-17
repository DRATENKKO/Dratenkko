---
slug: flow
title: Key flows
role: key flows
updated: "2026-07-02T09:00:11"
---

# Key flows

```mermaid
sequenceDiagram
  participant Visit as Visitante
  participant Hero as Hero/CTA
  participant Projects as Proyectos
  participant Assistant as Asistente/Terminal
  participant Contact as Contacto
  Visit->>Hero: entiende propuesta
  Hero->>Projects: revisa trabajos
  Projects->>Assistant: pregunta/detalla interés
  Assistant->>Contact: deriva a contacto
  Contact-->>Visit: WhatsApp / LinkedIn / CV
```
