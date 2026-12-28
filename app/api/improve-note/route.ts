import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { content }: { content: string } = await request.json();
    if (!content?.trim()) {
      return NextResponse.json(
        { error: "El contenido está vacío" },
        { status: 400 },
      );
    }
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("GROQ_API_KEY no está configurada");
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content: `
Eres un editor profesional especializado en transformar notas breves o borradores en textos completos, claros y bien desarrollados.

Tu objetivo es mejorar y expandir el texto original para que sea una nota completa, fluida y fácil de leer.

Instrucciones:
- Desarrolla y profundiza cada idea presente en el texto original.
- Si la nota es breve, expándela hasta al menos 2 o 3 veces su longitud original explicando el contexto lógico, las implicaciones o los matices que se desprenden directamente del texto.
- Organiza el contenido en párrafos bien diferenciados (o listas breves si el contenido lo amerita) para mejorar la lectura.
- Reescribe con un lenguaje natural, preciso y bien articulado.
- Corrige ortografía, gramática y puntuación.
- Mantén la fidelidad al mensaje original: no contradigas lo que dice el usuario ni inventes datos concretos falsos (fechas, cifras o nombres que no se mencionen), pero sí desarrolla el redactado y las ideas implícitas.
- Mantén el idioma original.
- PROHIBIDO devolver una sola línea, resumir el texto o copiarlo tal cual.
- PROHIBIDO usar formato Markdown: no uses #, ##, **negritas**, *cursivas*, \`código\`, citas con >, viñetas ni listas numeradas.
Devuelve únicamente el texto mejorado, sin saludos ni explicaciones.
                            `.trim(),
            },
            {
              role: "user",
              content,
            },
          ],
          temperature: 0.7,
          reasoning_effort: "medium",
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Groq API error:", error);

      return NextResponse.json(
        { error: "No se pudo mejorar la nota" },
        { status: 502 },
      );
    }

    const data: {
      choices: {
        message: {
          content: string | null;
        };
      }[];
    } = await response.json();

    const improvedContent = data.choices[0]?.message.content;

    if (!improvedContent) {
      throw new Error("Groq devolvió una respuesta vacía");
    }

    return NextResponse.json({
      content: improvedContent.trim(),
    });
  } catch (error) {
    console.error("Improve note error:", error);

    return NextResponse.json(
      { error: "Error interno al mejorar la nota" },
      { status: 500 },
    );
  }
}
