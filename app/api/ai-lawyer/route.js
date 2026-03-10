import Groq from "groq-sdk"
import { extractTextFromPDF } from "../../lib/pdfParser"

export async function POST(req){

  try{

    const formData = await req.formData()

    const file = formData.get("file")
    const textInput = formData.get("text")
    const question = formData.get("question")
    const action = formData.get("action")

    let text = textInput || ""

    if(file && file.name.endsWith(".pdf")){
      text = await extractTextFromPDF(file)
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    })

    let prompt = ""

    if(action === "summary"){

      prompt = `
You are an expert legal assistant specializing in Indian law.

Summarize the following legal case clearly with these sections:

1. Case Background
2. Key Facts
3. Legal Issues
4. Important Laws Involved
5. Final Understanding of the Case

CASE:
${text}

Provide a structured and easy-to-read summary.
`

    }

    else if(action === "advisory"){

      prompt = `
You are an expert Indian legal advisor.

Analyze the case and provide:

1. Legal Advisory
2. Important Legal Issues
3. Relevant IPC Sections
4. Relevant Constitution Articles (if applicable)
5. Suggested Legal Strategy

If unsure about any law reference, mention "Possible reference".

CASE:
${text}

Give a structured response.
`

    }

    else if(action === "prediction"){

      prompt = `
You are an expert legal analyst specializing in Indian law.

Analyze the following legal case and provide:

1. Likely Outcome of the Case
2. Probability of Possible Outcomes
3. Reasoning Behind the Prediction
4. Relevant IPC Sections
5. Relevant Constitution Articles
6. Similar Supreme Court or High Court cases (if known)

If unsure about any legal reference or precedent, write "Possible reference".

CASE:
${text}

Provide the response in clearly labeled sections.
`

    }

    else{

      prompt = `
You are an expert Indian legal assistant.

Answer the user's question strictly based on the provided case.

While answering, also include if applicable:

• Relevant IPC Sections
• Relevant Constitution Articles
• Similar Supreme Court or High Court cases

If unsure about a law citation, mention "Possible reference".

CASE:
${text}

USER QUESTION:
${question}

Provide a clear structured response.
`

    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role:"user",
          content:prompt
        }
      ]
    })

    return Response.json({
      result: completion.choices[0].message.content
    })

  }
  catch(err){

    console.error(err)

    return Response.json({
      result:"AI analysis failed."
    })

  }
}