import asyncio
import edge_tts
from pathlib import Path

OUTPUT = Path("public")
OUTPUT.mkdir(exist_ok=True)

VOICE = "ta-IN-PallaviNeural"

audio_texts = {
    "tamil-greeting.mp3": "வணக்கம்! நான் CurrentMitra. மின்சாரம் தொடர்பாக உங்களுக்கு எப்படி உதவலாம்?",

    "tamil-bill.mp3": "மின் கட்டணம் அதிகரிக்க அதிக மின்சாரப் பயன்பாடு, சாதனங்களை நீண்ட நேரம் இயக்குவது அல்லது பருவநிலை மாற்றங்கள் காரணமாக இருக்கலாம். உங்கள் மீட்டர் அளவைச் சரிபார்த்து முந்தைய மாதத்துடன் ஒப்பிடுங்கள்.",

    "tamil-save.mp3": "மின்சாரத்தைச் சேமிக்க தேவையில்லாத விளக்குகள் மற்றும் மின்விசிறிகளை அணைக்கவும். LED விளக்குகளைப் பயன்படுத்தவும். சார்ஜர்களைத் தேவையில்லாமல் இணைத்து வைக்காதீர்கள். ஏசி வெப்பநிலையை 24 முதல் 26 டிகிரி வரை வைக்கலாம்.",

    "tamil-outage.mp3": "மின்தடை ஏற்பட்டால் அருகிலுள்ள வீடுகளிலும் மின்சாரம் உள்ளதா எனப் பாருங்கள். முக்கியமான மின்சாதனங்களை அணைக்கவும். மின்கம்பிகள் அறுந்து கிடந்தால் தொடாதீர்கள். உங்கள் உள்ளூர் மின்வாரியத்தைத் தொடர்புகொள்ளுங்கள்.",

    "tamil-compare.mp3": "உங்கள் கட்டணத்தை ஒப்பிட முந்தைய மற்றும் தற்போதைய கட்டணத் தொகைகளை உள்ளிடுங்கள். உதாரணம்: முந்தைய கட்டணம் 800 ரூபாய், தற்போதைய கட்டணம் 1200 ரூபாய்.",

    "tamil-general.mp3": "மின் கட்டணத்தைப் புரிந்துகொள்ளவும், மின்சாரத்தைச் சேமிக்கவும், மின்தடை பாதுகாப்பு வழிகாட்டுதலைப் பெறவும் என்னிடம் கேளுங்கள்."
}

async def main():
    for filename, text in audio_texts.items():
        print("Generating:", filename)
        communicate = edge_tts.Communicate(text, VOICE)
        await communicate.save(str(OUTPUT / filename))

    print("All Tamil audio files generated successfully!")

asyncio.run(main())