import type { INodeProperties } from 'n8n-workflow';

export const callsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					]
				}
			},
			"options": [
				{
					"name": "Get Calls",
					"value": "Get Calls",
					"action": "Get details of your calls",
					"description": "Get details of your calls",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/"
						}
					}
				},
				{
					"name": "Create Call",
					"value": "Create Call",
					"action": "Create an outbound call",
					"description": "Create an outbound Call",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/"
						}
					}
				},
				{
					"name": "Get Call",
					"value": "Get Call",
					"action": "Get detail of a specific call",
					"description": "Get detail of a specific call",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"uuid\"]}}"
						}
					}
				},
				{
					"name": "Update Call",
					"value": "Update Call",
					"action": "Modify an in progress call",
					"description": "Modify an in progress call",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"uuid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filter by call status",
			"default": "started",
			"type": "options",
			"options": [
				{
					"name": "Started",
					"value": "started"
				},
				{
					"name": "Ringing",
					"value": "ringing"
				},
				{
					"name": "Answered",
					"value": "answered"
				},
				{
					"name": "Machine",
					"value": "machine"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Busy",
					"value": "busy"
				},
				{
					"name": "Cancelled",
					"value": "cancelled"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Rejected",
					"value": "rejected"
				},
				{
					"name": "Timeout",
					"value": "timeout"
				},
				{
					"name": "Unanswered",
					"value": "unanswered"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Date Start",
			"name": "date_start",
			"description": "Return the records that occurred after this point in time",
			"default": "2016-11-14T07:45:14Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Date End",
			"name": "date_end",
			"description": "Return the records that occurred before this point in time",
			"default": "2016-11-14T07:45:14Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Return this amount of records in the response",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Record Index",
			"name": "record_index",
			"description": "Return calls from this index in the response",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "record_index",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Either ascending or  descending order.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "Conversation Uuid",
			"name": "conversation_uuid",
			"description": "Return all the records associated with a specific conversation.",
			"default": "CON-f972836a-550f-45fa-956c-12a2ab5b7d22",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "conversation_uuid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Calls"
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
						"Calls"
					],
					"operation": [
						"Get Calls"
					]
				}
			}
		},
		{
			"displayName": "POST /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "POST /<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Create Call"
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
						"Calls"
					],
					"operation": [
						"Create Call"
					]
				}
			}
		},
		{
			"displayName": "GET /{uuid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Get Call"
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
						"Calls"
					],
					"operation": [
						"Get Call"
					]
				}
			}
		},
		{
			"displayName": "PUT /{uuid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Action",
			"name": "action",
			"type": "options",
			"default": "transfer",
			"description": "Transfer the call to a new NCCO",
			"options": [
				{
					"name": "Transfer",
					"value": "transfer"
				}
			],
			"routing": {
				"send": {
					"property": "action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination",
			"name": "destination",
			"type": "json",
			"default": "{\n  \"ncco\": [\n    {\n      \"action\": \"talk\",\n      \"text\": \"Hello World\"\n    }\n  ],\n  \"type\": \"ncco\"\n}",
			"routing": {
				"send": {
					"property": "destination",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Calls"
					],
					"operation": [
						"Update Call"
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
						"Calls"
					],
					"operation": [
						"Update Call"
					]
				}
			}
		},
];
