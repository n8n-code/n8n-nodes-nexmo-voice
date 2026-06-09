import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { callsDescription } from './resources/calls';
import { streamAudioDescription } from './resources/stream-audio';
import { playTtsDescription } from './resources/play-tts';
import { playDtmfDescription } from './resources/play-dtmf';

export class NexmoVoice implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'nexmo-voice',
		name: 'N8nDevNexmoVoice',
		icon: { light: 'file:./nexmo-voice.svg', dark: 'file:./nexmo-voice.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Voice API lets you create outbound calls, control in-progress calls and get information about historical calls. More information about the Voice API can be found at <https://developer.nexmo.com..',
		defaults: { name: 'nexmo-voice' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNexmoVoiceApi',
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
			"options": [
				{
					"name": "Calls",
					"value": "Calls",
					"description": "Fetch, Create and Modify voice calls"
				},
				{
					"name": "Stream Audio",
					"value": "Stream Audio",
					"description": "Start or stop streaming audio in to an active call"
				},
				{
					"name": "Play TTS",
					"value": "Play TTS",
					"description": "Start or stop playing Text to Speech in to an active call"
				},
				{
					"name": "Play DTMF",
					"value": "Play DTMF",
					"description": "Play DTMF tones in to an active call"
				}
			],
			"default": ""
		},
		...callsDescription,
		...streamAudioDescription,
		...playTtsDescription,
		...playDtmfDescription
		],
	};
}
