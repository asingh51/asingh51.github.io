// Paste code notes here. Each entry shows up on /writing/code-notes.
// Put the code between backticks. If your code itself contains backticks or
// "${", escape them as \` and \${ .
export const snippets = [
  {
    id: "claude-tool-use-weather",
    title: "Claude tool use: weather lookup",
    language: "ts",
    date: "2026-12",
    note: "Full tool-use loop with the Anthropic SDK: Claude requests get_weather, we call Open-Meteo, send back a tool_result, and Claude answers.",
    code: `import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic();

const tools: Anthropic.Tool[] = [
  {
    name: "get_weather",
    description: "Get the current weather for a given location.",
    input_schema: {
      type: "object",
      properties: {
        location: { type: "string", description: "City and state, e.g. San Francisco, CA" }
      },
      required: ["location"]
    }
  }
];
const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "What's the weather in San Francisco?" }
];

// Claude replies with a tool_use block naming the tool and its arguments.
const response = await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1024,
  tools,
  // Ask for at most one tool call in each turn.
  tool_choice: { type: "auto", disable_parallel_tool_use: true },
  messages
});
const toolUse = response.content.find((block) => block.type === "tool_use")!;
console.log(\`Claude called \${JSON.stringify(toolUse.name)} with \${JSON.stringify(toolUse.input)}\`);

// Real weather lookup using Open-Meteo (free, no API key).
async function getWeather(location: string): Promise<string> {
  // Open-Meteo's geocoder matches on the city name, so drop any ", state" suffix.
  const city = location.split(",")[0].trim();
  const geoRes = await fetch(
    \`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1\`
  );
  const geo = (await geoRes.json()) as {
    results?: { name: string; latitude: number; longitude: number }[];
  };
  const place = geo.results?.[0];
  if (!place) return \`Could not find a location called "\${location}".\`;

  const wxRes = await fetch(
    \`https://api.open-meteo.com/v1/forecast?latitude=\${place.latitude}&longitude=\${place.longitude}\` +
      \`&current=temperature_2m,weather_code,wind_speed_10m\`
  );
  const wx = (await wxRes.json()) as {
    current: { temperature_2m: number; weather_code: number; wind_speed_10m: number };
  };
  const { temperature_2m, weather_code, wind_speed_10m } = wx.current;
  return \`\${temperature_2m} degrees Celsius, WMO weather code \${weather_code}, wind \${wind_speed_10m} km/h in \${place.name}\`;
}

// Run the tool, then send the result back in a tool_result block.
// Map tool names (as declared in \`tools\`) to the real functions. Claude picks the
// name; this table is what connects "get_weather" to getWeather().
const toolImplementations: Record<string, (input: any) => Promise<string>> = {
  get_weather: ({ location }: { location: string }) => getWeather(location),
};
const impl = toolImplementations[toolUse.name];
const weather = impl ? await impl(toolUse.input) : \`Unknown tool: \${toolUse.name}\`;
console.log(\`Tool result: \${weather}\`);
messages.push(
  { role: "assistant", content: response.content },
  {
    role: "user",
    content: [{ type: "tool_result", tool_use_id: toolUse.id, content: weather }]
  }
);
const followup = await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1024,
  tools,
  tool_choice: { type: "auto", disable_parallel_tool_use: true },
  messages
});

// Claude uses the result to answer the original question.
const finalText = followup.content.find((block) => block.type === "text")!;
console.log(finalText.text);`,
  },
  {
    id: "example-debounce",
    title: "Debounce helper",
    language: "js",
    date: "2026-12",
    note: "Example entry. Replace or delete it, then paste your own below.",
    code: `export function debounce(fn, ms = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}`,
  },
];
