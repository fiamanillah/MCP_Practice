import 'module-alias/register';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new McpServer({
    name: 'test',
    description: 'test',
    version: '1.0.0',
    capabilities: { resource: {}, tools: {}, prompts: {} },
});
async function main() {
    console.log('Starting server...');
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main().catch(error => {
    console.error('[ERROR]: Fatal error in main():', error);
    process.exit(1);
});
