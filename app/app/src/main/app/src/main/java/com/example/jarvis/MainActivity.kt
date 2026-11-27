
package com.example.jarvis

import android.app.Activity
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.view.Gravity
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import java.util.Locale

class MainActivity : Activity(), TextToSpeech.OnInitListener {

    private lateinit var tts: TextToSpeech
    private lateinit var output: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        tts = TextToSpeech(this, this)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(30, 40, 30, 30)
            setBackgroundColor(0xFF07111F.toInt())
        }

        val title = TextView(this).apply {
            text = "J.A.R.V.I.S."
            textSize = 30f
            gravity = Gravity.CENTER
            setTextColor(0xFF55DFFF.toInt())
        }

        val input = EditText(this).apply {
            hint = "Digite um comando..."
            setTextColor(0xFFFFFFFF.toInt())
            setHintTextColor(0xFF7892A5.toInt())
        }

        val button = Button(this).apply {
            text = "EXECUTAR"
        }

        output = TextView(this).apply {
            text = "Sistema iniciado."
            textSize = 18f
            setTextColor(0xFFFFFFFF.toInt())
            gravity = Gravity.CENTER
        }

        button.setOnClickListener {
            val question = input.text.toString().trim()

            val answer = when {
                question == "1+1" ||
                question == "1 + 1" -> "1 mais 1 é igual a 2."

                question.contains("hora", true) ->
                    "Agora são " +
                    java.text.SimpleDateFormat(
                        "HH:mm",
                        Locale("pt", "BR")
                    ).format(java.util.Date())

                question.contains("olá", true) ||
                question.contains("oi", true) ->
                    "Olá! JARVIS está pronto."

                else ->
                    "Ainda estou aprendendo. IA será conectada depois."
            }

            output.text = answer

            tts.speak(
                answer,
                TextToSpeech.QUEUE_FLUSH,
                null,
                "jarvis"
            )
        }

        layout.addView(title)
        layout.addView(input)
        layout.addView(button)
        layout.addView(output)

        setContentView(layout)
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts.language = Locale("pt", "BR")
        }
    }

    override fun onDestroy() {
        tts.stop()
        tts.shutdown()
        super.onDestroy()
    }
}
