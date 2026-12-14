import { createServerFn } from '@tanstack/react-start';
import { GatewayError, streamResponse } from '@lovable.dev/ai-gateway';
import { z } from 'zod';
import { landmarks } from '@/components/dhafra/landmarks';

const inputSchema = z.object({ image: z.string().regex(/^data:image\/(jpeg|png|webp);base64,/).max(6_000_000) });
const resultSchema = z.object({ landmarkId: z.string(), confidence: z.enum(['high', 'medium', 'low', 'none']), observed: z.string(), observedAr: z.string() });
export type LensResult = { ok: true; landmarkId: string | null; confidence: 'high' | 'medium' | 'low' | 'none'; observed: string; observedAr: string } | { ok: false };

/** Compares a visitor photo against the known landmark list only. Never produces history itself. */
export const identifyLandmark = createServerFn({ method: 'POST' })
  .inputValidator((input) => inputSchema.parse(input))
  .handler(async ({ data }): Promise<LensResult> => {
    const known = landmarks.map((item) => `- id: ${item.id}; name: ${item.name}; location: ${item.location}; visual cues: ${item.visualCues}`).join('\n');
    const instructions = `You are the recognition step of Dhafra Lens, a heritage app for the Al Dhafra Region of Abu Dhabi. Decide whether the photo shows one of these known landmarks:\n${known}\nRules: Return landmarkId exactly as listed, or "none". confidence "high" only when the image clearly matches the listed visual cues and setting; "medium" when it plausibly matches but could be another similar fort; "low" or "none" otherwise (for example a different building, a non-heritage subject, or an unclear photo). Many Gulf forts look alike, so be cautious. Never invent history. observed: one short neutral sentence describing what is visible, in English; observedAr: the same sentence in Arabic.`;
    const schema = { type: 'object', additionalProperties: false, required: ['landmarkId', 'confidence', 'observed', 'observedAr'], properties: { landmarkId: { type: 'string' }, confidence: { type: 'string', enum: ['high', 'medium', 'low', 'none'] }, observed: { type: 'string' }, observedAr: { type: 'string' } } };
    try {
      const stream = await streamResponse({
        model: 'openai/gpt-6-astra', instructions,
        input: [{ role: 'user', content: [{ type: 'input_text', text: 'Identify this photo against the known landmarks. Return JSON.' }, { type: 'input_image', image_url: data.image, detail: 'auto' }] }],
        text: { format: { type: 'json_schema', name: 'lens_match', schema, strict: true } },
        reasoning: { effort: 'low' },
      });
      let output = '';
      for await (const event of stream) if (event.type === 'response.output_text.delta') output += event.delta;
      const parsed = resultSchema.parse(JSON.parse(output));
      const match = landmarks.find((item) => item.id === parsed.landmarkId);
      return { ok: true, landmarkId: match ? match.id : null, confidence: match ? parsed.confidence : 'none', observed: parsed.observed, observedAr: parsed.observedAr };
    } catch (error) {
      console.error('Dhafra Lens recognition unavailable', error instanceof GatewayError ? error.code : 'application_error');
      return { ok: false };
    }
  });
