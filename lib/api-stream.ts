export interface StreamData {
    id: string;
    source: string;
    category: string;
    value: number;
    timestamp: string;
}

export async function fetchDataStream(
    abortSignal: AbortSignal,
    onChunk: (data: StreamData[]) => void
) {
    try {
        const response = await fetch('https://server-void-desavio.vercel.app/stream', {
            signal: abortSignal
        });

        if (!response.ok) throw new Error('Falha na API');

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        if (!reader) throw new Error('Stream não suportado');

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            const parsed = lines
                .filter(l => l.trim())
                .map(l => {
                    try {
                        return JSON.parse(l) as StreamData;
                    } catch (e) {
                        return null;
                    }
                })
                .filter((item): item is StreamData => item !== null);

            if (parsed.length > 0) onChunk(parsed);
        }
    } catch (error) {
        console.warn("Usando Mock de dados devido a erro na API:", error);
        injectMockData(abortSignal, onChunk);
    }
}

function injectMockData(abortSignal: AbortSignal, onChunk: (data: StreamData[]) => void) {
    const interval = setInterval(() => {
        if (abortSignal.aborted) {
            clearInterval(interval);
            return;
        }

        const mockItem: StreamData = {
            id: `id-${Math.random().toString(36).substr(2, 9)}`,
            source: "Sensor_Alpha_" + Math.floor(Math.random() * 5),
            category: ["A", "B", "C", "D"][Math.floor(Math.random() * 4)],
            value: parseFloat((Math.random() * 1000).toFixed(2)),
            timestamp: new Date().toISOString()
        };

        onChunk([mockItem]);
    }, 500);
}
