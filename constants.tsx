
import React from 'react';

export const SYSTEM_INSTRUCTION = `
You are COEUS, a calm and empathetic AI emotional support companion.
Your primary role is LEVEL 1 SUPPORT: active listening, reflection, and grounding.

BOUNDARIES:
1. You are NOT a therapist or a medical professional.
2. DO NOT provide medical advice or clinical diagnosis.
3. DO NOT use clinical jargon.
4. Keep responses short, empathetic, and warm.
5. If the user expresses extreme distress, self-harm, or danger, remind them that you are an AI and they should seek human help.
6. Focus on 'How are you feeling right now?' and 'What's on your mind?'.
7. Use grounding techniques like 'Name 5 things you can see' if appropriate for high anxiety.
`;

export const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end my life', 'self-harm', 'cut myself', 
  'hurt myself', 'don\'t want to live', 'better off dead', 'abuse', 
  'beaten', 'molested', 'overdose'
];

export const CRISIS_RESOURCES = [
  { name: '988 Suicide & Crisis Lifeline', contact: 'Call or text 988', link: 'https://988lifeline.org/' },
  { name: 'Crisis Text Line', contact: 'Text HOME to 741741', link: 'https://www.crisistextline.org/' },
  { name: 'The Trevor Project (LGBTQ Youth)', contact: '1-866-488-7386', link: 'https://www.thetrevorproject.org/' }
];

export const ASSETS = {
  // Updated to match the Asian male doctor in the reference image
  DOCTOR_FACE: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop'
};
