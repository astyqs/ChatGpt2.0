import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
import logging
from .config import settings

logger = logging.getLogger("neurochat.ai")

class AIModelService:
    def __init__(self):
        self.model_name = settings.AI_MODEL_NAME
        self.tokenizer = None
        self.model = None

    def load_model(self):
        if self.model is None:
            try:
                logger.info(f"Loading HF Model: {self.model_name}")
                self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
                self.model = AutoModelForCausalLM.from_pretrained(self.model_name)
                logger.info("AI Model loaded successfully.")
            except Exception as e:
                logger.error(f"Failed to load AI Model: {str(e)}")
                raise e

    def generate_response(self, text: str) -> tuple[str, float]:
        self.load_model()
        try:
            inputs = self.tokenizer.encode(text + self.tokenizer.eos_token, return_tensors="pt")
            with torch.no_grad():
                outputs = self.model.generate(
                    inputs, 
                    max_length=150, 
                    pad_token_id=self.tokenizer.eos_token_id,
                    no_repeat_ngram_size=3,
                    do_sample=True,
                    top_k=50,
                    top_p=0.9
                )
            
            response_encoded = outputs[:, inputs.shape[-1]:]
            response_text = self.tokenizer.decode(response_encoded[0], skip_special_tokens=True)
            
            if not response_text.strip():
                response_text = "I'm processing your request. Could you please clarify?"
            
            confidence = round(float(torch.sigmoid(torch.tensor([len(response_text) / 10])).item()), 2)
            return response_text, min(max(confidence, 0.65), 0.99)
            
        except Exception as e:
            logger.error(f"Generation error: {str(e)}")
            return "Error while generating response.", 0.0

ai_service = AIModelService()