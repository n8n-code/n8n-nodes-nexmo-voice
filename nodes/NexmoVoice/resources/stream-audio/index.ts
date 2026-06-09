import type { INodeProperties } from 'n8n-workflow';

export const streamAudioDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					]
				}
			},
			"options": [
				{
					"name": "Stop Stream",
					"value": "Stop Stream",
					"action": "Stop playing an audio file into a call",
					"description": "Stop playing an audio file into a call",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"uuid\"]}}/stream"
						}
					}
				},
				{
					"name": "Start Stream",
					"value": "Start Stream",
					"action": "Play an audio file into a call",
					"description": "Play an audio file into a call",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"uuid\"]}}/stream"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /{uuid}/stream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					],
					"operation": [
						"Stop Stream"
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
						"Stream Audio"
					],
					"operation": [
						"Stop Stream"
					]
				}
			}
		},
		{
			"displayName": "PUT /{uuid}/stream",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					],
					"operation": [
						"Start Stream"
					]
				}
			}
		},
		{
			"displayName": "Level",
			"name": "level",
			"type": "string",
			"default": "0.4",
			"description": "Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.",
			"routing": {
				"send": {
					"property": "level",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					],
					"operation": [
						"Start Stream"
					]
				}
			}
		},
		{
			"displayName": "Loop",
			"name": "loop",
			"type": "number",
			"default": 1,
			"description": "the number of times to play the file, 0 for infinite",
			"routing": {
				"send": {
					"property": "loop",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					],
					"operation": [
						"Start Stream"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stream Url",
			"name": "stream_url",
			"type": "json",
			"default": "[\n  \"https://example.com/waiting.mp3\"\n]",
			"routing": {
				"send": {
					"property": "stream_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stream Audio"
					],
					"operation": [
						"Start Stream"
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
						"Stream Audio"
					],
					"operation": [
						"Start Stream"
					]
				}
			}
		},
];
