import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMysqlPrivatelinkresources implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure MySQL Privatelinkresources',
                name: 'N8nDevAzureMysqlPrivatelinkresources',
                icon: { light: 'file:./azure-mysql-privatelinkresources.png', dark: 'file:./azure-mysql-privatelinkresources.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure MySQL API enables CRUD for servers, databases, firewall rules, VNET rules, and security policies.',
                defaults: { name: 'Azure MySQL Privatelinkresources' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMysqlPrivatelinkresourcesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
