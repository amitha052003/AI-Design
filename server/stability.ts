import fetch from 'node-fetch';

const engineId = 'stable-diffusion-xl-1024-v1-0';
const apiHost = 'https://api.stability.ai';

export async function generateImage(prompt: string): Promise<string> {
    if (!process.env.STABILITY_KEY) {
        throw new Error('Missing Stability API key.');
    }

    const response = await fetch(
        `${apiHost}/v1/generation/${engineId}/text-to-image`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${process.env.STABILITY_KEY}`,
            },
            body: JSON.stringify({
                text_prompts: [
                    {
                        text: prompt,
                        weight: 1
                    }
                ],
                cfg_scale: 8,
                clip_guidance_preset: 'FAST_BLUE',
                height: 1024,
                width: 1024,
                steps: 30,
                samples: 1,
                style_preset: "isometric",
            }),
        }
    );

    if (!response.ok) {
        const error = await response.json() as { message?: string };
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    const responseJSON = await response.json() as { artifacts: Array<{ base64: string }> };
    const base64Image = responseJSON.artifacts[0].base64;
    return `data:image/png;base64,${base64Image}`;
}