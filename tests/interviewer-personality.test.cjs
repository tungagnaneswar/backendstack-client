const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pickVoiceForPersonality } = require("../src/features/interview-prep/services/voiceSpeechEngine.ts");

const PRESETS_PATH = [
  path.resolve(__dirname, "../../backendstack-server/src/main/resources/personalities/interviewer-personalities.json"),
  path.resolve(__dirname, "../../backendstack-server-java/src/main/resources/personalities/interviewer-personalities.json"),
].find((p) => fs.existsSync(p));

test("personality preset catalog defines all four required presets with Friendly & Conversational default", () => {
  const presets = JSON.parse(fs.readFileSync(PRESETS_PATH, "utf8"));
  assert.equal(presets.length, 4);

  const ids = presets.map((p) => p.id);
  assert.deepEqual(ids, [
    "friendly_conversational",
    "professional",
    "friendly_mentor",
    "strict_technical",
  ]);

  const defaults = presets.filter((p) => p.isDefault);
  assert.equal(defaults.length, 1);
  assert.equal(defaults[0].id, "friendly_conversational");

  for (const p of presets) {
    assert.ok(p.name && p.description && p.communicationStyle);
    assert.ok(p.voiceCharacteristics && p.voiceCharacteristics.previewSampleText);
    assert.ok(typeof p.speakingSpeed === "number" && p.speakingSpeed > 0.7 && p.speakingSpeed < 1.4);
    assert.ok(p.formalityLevel && p.emotionalExpressiveness && p.humourLevel);
    assert.ok(Array.isArray(p.conversationBehaviour) && p.conversationBehaviour.length >= 2);
    assert.ok(Array.isArray(p.interviewBehaviour) && p.interviewBehaviour.length >= 2);
    assert.ok(p.systemPromptInstructions && p.systemPromptInstructions.length > 40);
  }
});

test("voiceSpeechEngine selects distinct browser voices matched to personality profile and respects manual override", () => {
  const mockVoices = [
    { name: "Microsoft Aria Online (Natural) - English (United States)", lang: "en-US" },
    { name: "Microsoft Brian Online (Natural) - English (United States)", lang: "en-US" },
    { name: "Microsoft Christopher Online (Natural) - English (United States)", lang: "en-US" },
    { name: "Microsoft Eric Online (Natural) - English (United States)", lang: "en-US" },
    { name: "Microsoft Andrew Online (Natural) - English (United States)", lang: "en-US" },
  ];

  const presets = JSON.parse(fs.readFileSync(PRESETS_PATH, "utf8"));
  const friendly = presets.find((p) => p.id === "friendly_conversational");
  const mentor = presets.find((p) => p.id === "friendly_mentor");
  const strict = presets.find((p) => p.id === "strict_technical");

  assert.equal(pickVoiceForPersonality(mockVoices, friendly).name, mockVoices[1].name);
  assert.equal(pickVoiceForPersonality(mockVoices, mentor).name, mockVoices[4].name);
  assert.equal(pickVoiceForPersonality(mockVoices, strict).name, mockVoices[3].name);
  assert.equal(
    pickVoiceForPersonality(mockVoices, friendly, mockVoices[2].name).name,
    mockVoices[2].name
  );
});
