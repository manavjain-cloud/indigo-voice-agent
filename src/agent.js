import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
export const TOOLS = ['get_booking', 'get_alternative_flights', 'rebook_flight', 'refund_booking'];
export const WELCOME = 'Hello, this is Asha, IndiGo\'s virtual assistant, calling about your cancelled flight. May I have your PNR and last name?';

// Spoken by the tool itself: a failed transfer is never reported back to the model.
export const HANDOFF = 'I am connecting you to a colleague now. If the line does not connect, please call IndiGo customer support and quote your PNR.';

export function buildAgent(env) {
  const tools = [], tools_params = {};
  for (const name of TOOLS) {
    const { value, ...tool } = JSON.parse(read(`bolna/tools/${name}.json`));
    tools.push(tool);
    tools_params[name] = { ...value, api_token: `Bearer ${env.MESA_SANDBOX_API_TOKEN}`, pre_call_message: tool.pre_call_message };
  }
  if (env.HUMAN_TRANSFER_NUMBER) {
    tools.push({
      name: 'transfer_call', key: 'transfer_call', pre_call_message: HANDOFF,
      description: 'Transfer to a human when the caller asks for a person, verification failed twice, or you cannot safely finish.',
      parameters: { type: 'object', properties: { call_sid: { type: 'string', description: 'unique call id' } }, required: ['call_sid'] },
    });
    tools_params.transfer_call = {
      method: 'POST', url: null, api_token: null, pre_call_message: HANDOFF,
      param: JSON.stringify({ call_transfer_number: env.HUMAN_TRANSFER_NUMBER, call_sid: '%(call_sid)s' }),
    };
  }
  return {
    agent_config: {
      agent_name: 'IndiGo Rebooking Agent (Mesa simulation)',
      agent_welcome_message: WELCOME,
      tasks: [{
        task_type: 'conversation',
        toolchain: { execution: 'parallel', pipelines: [['transcriber', 'llm', 'synthesizer']] },
        tools_config: {
          llm_agent: {
            agent_type: 'simple_llm_agent', agent_flow_type: 'streaming',
            llm_config: { provider: 'google', model: env.LLM_MODEL || 'gemini-2.5-flash', max_tokens: 200, temperature: 0.1 },
          },
          transcriber: { provider: 'sarvam', model: 'saaras:v4', language: 'en', stream: true, endpointing: 700 },
          synthesizer: {
            provider: 'sarvam', stream: true, buffer_size: 150, audio_format: 'wav',
            provider_config: { voice: 'Priya', voice_id: 'priya', model: 'bulbul:v3', language: 'en' },
          },
          input: { provider: 'plivo', format: 'wav' },
          output: { provider: 'plivo', format: 'wav' },
          api_tools: { tools, tools_params },
        },
        task_config: { call_terminate: 420, hangup_after_silence: 30, number_of_words_for_interruption: 2, incremental_delay: 1200 },
      }],
    },
    agent_prompts: { task_1: { system_prompt: read('prompts/indigo-system-prompt.md') } },
  };
}
