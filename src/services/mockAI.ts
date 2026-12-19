
const mockResponses: string[] = [
    "That's a great question! Let me explain it step by step.\n\nThe key idea is to understand the underlying concept first, and then see how everything connects.",
    "Absolutely! Here's how I would approach this.\n\n1. Understand the problem.\n2. Break it into smaller parts.\n3. Implement the solution.\n4. Test it with different cases.\n\nThis approach will help you build a solid understanding.",
    "Interesting question! Let's explore this together.\n\nThe important thing is to focus on the fundamentals before moving toward more advanced concepts."
]

export const getMockAIResponse = async (): Promise<string> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = Math.floor(Math.random() * mockResponses.length)

            resolve(
                `${mockResponses[index]}\n\n*This is a simulated Nova AI response. Real AI integration is coming soon.*`
            )
        }, 1500)
    })
}


