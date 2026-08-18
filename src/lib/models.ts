export const MODEL_IDS = ["deepseek-v3", "deepseek-r1"] as const;

export type ModelId = (typeof MODEL_IDS)[number];

export const DEFAULT_MODEL: ModelId = "deepseek-v3";

export const MODELS: Record<
  ModelId,
  { label: string; shortLabel: string }
> = {
  "deepseek-v3": { label: "DeepSeek V3", shortLabel: "V3" },
  "deepseek-r1": { label: "DeepSeek R1", shortLabel: "R1" },
};

export function isModelId(value: unknown): value is ModelId {
  return typeof value === "string" && MODEL_IDS.includes(value as ModelId);
}

export function parseModelId(value: unknown): ModelId {
  return isModelId(value) ? value : DEFAULT_MODEL;
}

export function nextModel(model: ModelId): ModelId {
  return model === "deepseek-v3" ? "deepseek-r1" : "deepseek-v3";
}
