---
title: Live video consultation platform for remote appointments
period: 2022 – 2024
summary: End-to-end Flutter app for remote consultations, live on the App Store and Google Play.
stack: [Flutter, Riverpod, Bloc, WebRTC, Twilio Video, CI/CD]
order: 2
---
## Context
A remote consultation product built with Japanese stakeholders in a distributed Agile team.

## Approach
- Architected the app in Dart with Riverpod and Bloc, REST integration, and unit, widget and golden tests.
- Owned the WebRTC layer on Twilio Programmable Video and maintained the CI/CD pipelines.

## Challenge
Call quality bugs lived in native plugin code: Bluetooth audio routing, audio-manager behavior and renderer lifecycle on disconnect.

## Outcome
Fixed those issues in the plugin fork and launched on both App Store and Google Play with continuous releases.
