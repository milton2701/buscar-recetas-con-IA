import { openrouter } from "../lib/ai";
import { streamText } from "ai";

export default {
  async generateRecipe(prompt: string) {
    const response = await streamText({
      model: openrouter("poolside/laguna-xs.2:free"),
      prompt,
      temperature: 1,
      system:
        "Eres un experto mixólogo. La receta debe incluir el nombre de la bebida, los ingredientes necesarios y las instrucciones para prepararla. Responde en formato de texto plano, sin formato ni etiquetas ni emojis. Al final das recomendaciones de presentacion",
        
    });

    return response.textStream;
  },
};
