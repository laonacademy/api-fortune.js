export default async function handler(req, res) {
  // 사용자가 보낸 질문 받기
  const { question } = req.body;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5",
        max_tokens: 1024,
        messages: [
          {
            role: "user",
            content: `당신은 주역 점괘를 봐주는 지혜로운 조언자입니다. 다음 고민에 주역의 지혜로 답해주세요: ${question}`
          }
        ]
      })
    });

    const data = await response.json();
    const answer = data.content[0].text;

    res.status(200).json({ answer });
  } catch (error) {
    res.status(500).json({ error: "답변 생성 중 오류가 발생했습니다." });
  }
}