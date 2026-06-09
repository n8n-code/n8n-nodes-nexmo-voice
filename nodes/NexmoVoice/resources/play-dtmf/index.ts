import type { INodeProperties } from 'n8n-workflow';

export const playDtmfDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Play DTMF"
					]
				}
			},
			"options": [
				{
					"name": "Start DTMF",
					"value": "Start DTMF",
					"action": "Play DTMF tones into a call",
					"description": "Play DTMF tones into a call",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"uuid\"]}}/dtmf"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /{uuid}/dtmf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Play DTMF"
					],
					"operation": [
						"Start DTMF"
					]
				}
			}
		},
		{
			"displayName": "Digits",
			"name": "digits",
			"type": "string",
			"default": 1713,
			"description": "The digits to send",
			"routing": {
				"send": {
					"property": "digits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play DTMF"
					],
					"operation": [
						"Start DTMF"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play DTMF"
					],
					"operation": [
						"Start DTMF"
					]
				}
			}
		},
];
