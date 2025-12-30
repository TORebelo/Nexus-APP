
import { GoogleGenAI, Type } from "@google/genai";
import { supabase } from '../lib/supabase';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const DEFAULT_MODEL = 'gemini-3-pro-preview';

/**
 * Generates a marketing campaign strategy and logs the AI usage.
 */
export const generateCampaignStrategy = async (
  product: string,
  audience: string,
  goals: string,
  userContext: { tenant_id: string; actor_id: string }
): Promise<string> => {
  
  // 1. Fetch Tenant Context
  let aiConfig: any = {};
  try {
    const { data } = await supabase
      .from('tenants')
      .select('ai_config')
      .eq('id', userContext.tenant_id)
      .single();
    aiConfig = data?.ai_config || {};
  } catch (e) {
    console.warn("Config fetch failed, using defaults");
  }

  const modelName = aiConfig.model || DEFAULT_MODEL;

  const prompt = `Generate a high-performance, data-driven marketing strategy.
    
    [STRATEGIC CONTEXT]
    Company: ${aiConfig.company_info || 'N/A'}
    Focus: ${aiConfig.strategic_focus || 'Growth'}
    Tone: ${aiConfig.tone || 'Professional'}

    [INPUT PARAMETERS]
    Product: ${product}
    Audience: ${audience}
    Goals: ${goals}`.trim();

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          strategy: { type: Type.STRING },
          channels: { type: Type.ARRAY, items: { type: Type.STRING } },
          budgetEstimate: { type: Type.STRING },
          keyTactics: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "strategy", "channels", "budgetEstimate", "keyTactics"],
      },
    },
  });

  const totalTokens = response.usageMetadata?.totalTokenCount || 0;

  // Log de Auditoria de IA - Aligned with schema (no actor_id/contact_id columns)
  try {
    await supabase.from('audit_logs').insert({
      tenant_id: userContext.tenant_id,
      action: 'AI_STRATEGY_GEN',
      details: {
        actor_id: userContext.actor_id, // Stored in JSONB
        summary: `AI Generated campaign strategy: ${product}`,
        tokens: totalTokens,
        model: modelName,
        usage_type: 'CAMPAIGN_FORGE',
        input_params: { product, audience, goals }
      }
    });
    
    // Disparar evento local para atualização instantânea do Sidebar
    window.dispatchEvent(new CustomEvent('nexus_spend_update', { 
      detail: { tokens: totalTokens } 
    }));
  } catch (err) {
    console.warn("AI Audit failed:", err);
  }

  return response.text || "{}";
};
