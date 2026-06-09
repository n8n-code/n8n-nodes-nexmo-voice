import type { INodeProperties } from 'n8n-workflow';

export const playTtsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					]
				}
			},
			"options": [
				{
					"name": "Stop Talk",
					"value": "Stop Talk",
					"action": "Stop text to speech in a call",
					"description": "Stop text to speech in a call",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"uuid\"]}}/talk"
						}
					}
				},
				{
					"name": "Start Talk",
					"value": "Start Talk",
					"action": "Play text to speech into a call",
					"description": "Play text to speech into a call",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"uuid\"]}}/talk"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /{uuid}/talk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Stop Talk"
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
						"Play TTS"
					],
					"operation": [
						"Stop Talk"
					]
				}
			}
		},
		{
			"displayName": "PUT /{uuid}/talk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"type": "options",
			"default": "en-US",
			"description": "The language to use",
			"options": [
				{
					"name": "Ar",
					"value": "ar"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "Cmn CN",
					"value": "cmn-CN"
				},
				{
					"name": "Cmn TW",
					"value": "cmn-TW"
				},
				{
					"name": "Cs CZ",
					"value": "cs-CZ"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "El GR",
					"value": "el-GR"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En GB WLS",
					"value": "en-GB-WLS"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Eu ES",
					"value": "eu-ES"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				},
				{
					"name": "Fil PH",
					"value": "fil-PH"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Hu HU",
					"value": "hu-HU"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Nb NO",
					"value": "nb-NO"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "No NO",
					"value": "no-NO"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sk SK",
					"value": "sk-SK"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Uk UA",
					"value": "uk-UA"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Yue CN",
					"value": "yue-CN"
				}
			],
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Level",
			"name": "level",
			"type": "string",
			"default": "0.4",
			"description": "The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.",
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
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Loop",
			"name": "loop",
			"type": "number",
			"default": 1,
			"description": "The number of times to repeat the text the file, 0 for infinite",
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
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Premium",
			"name": "premium",
			"type": "boolean",
			"default": false,
			"description": "Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).",
			"routing": {
				"send": {
					"property": "premium",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Style",
			"name": "style",
			"type": "number",
			"default": 0,
			"description": "The vocal style (vocal range, tessitura, and timbre) to use",
			"routing": {
				"send": {
					"property": "style",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "Hello. How are you today?",
			"description": "The text to read",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
		{
			"displayName": "Voice Name",
			"name": "voice_name",
			"type": "options",
			"default": "Kimberly",
			"description": "<strong>DEPRECATED</strong> The voice & language to use",
			"options": [
				{
					"name": "Aditi",
					"value": "Aditi"
				},
				{
					"name": "Agnieszka",
					"value": "Agnieszka"
				},
				{
					"name": "Alva",
					"value": "Alva"
				},
				{
					"name": "Amy",
					"value": "Amy"
				},
				{
					"name": "Astrid",
					"value": "Astrid"
				},
				{
					"name": "Bianca",
					"value": "Bianca"
				},
				{
					"name": "Brian",
					"value": "Brian"
				},
				{
					"name": "Carla",
					"value": "Carla"
				},
				{
					"name": "Carmen",
					"value": "Carmen"
				},
				{
					"name": "Carmit",
					"value": "Carmit"
				},
				{
					"name": "Catarina",
					"value": "Catarina"
				},
				{
					"name": "Celine",
					"value": "Celine"
				},
				{
					"name": "Cem",
					"value": "Cem"
				},
				{
					"name": "Chantal",
					"value": "Chantal"
				},
				{
					"name": "Chipmunk",
					"value": "Chipmunk"
				},
				{
					"name": "Conchita",
					"value": "Conchita"
				},
				{
					"name": "Cristiano",
					"value": "Cristiano"
				},
				{
					"name": "Damayanti",
					"value": "Damayanti"
				},
				{
					"name": "Dora",
					"value": "Dora"
				},
				{
					"name": "Emma",
					"value": "Emma"
				},
				{
					"name": "Empar",
					"value": "Empar"
				},
				{
					"name": "Enrique",
					"value": "Enrique"
				},
				{
					"name": "Eric",
					"value": "Eric"
				},
				{
					"name": "Ewa",
					"value": "Ewa"
				},
				{
					"name": "Felipe",
					"value": "Felipe"
				},
				{
					"name": "Filiz",
					"value": "Filiz"
				},
				{
					"name": "Geraint",
					"value": "Geraint"
				},
				{
					"name": "Giorgio",
					"value": "Giorgio"
				},
				{
					"name": "Gwyneth",
					"value": "Gwyneth"
				},
				{
					"name": "Hans",
					"value": "Hans"
				},
				{
					"name": "Henrik",
					"value": "Henrik"
				},
				{
					"name": "Ines",
					"value": "Ines"
				},
				{
					"name": "Ioana",
					"value": "Ioana"
				},
				{
					"name": "Iveta",
					"value": "Iveta"
				},
				{
					"name": "Ivy",
					"value": "Ivy"
				},
				{
					"name": "Jacek",
					"value": "Jacek"
				},
				{
					"name": "Jan",
					"value": "Jan"
				},
				{
					"name": "Jennifer",
					"value": "Jennifer"
				},
				{
					"name": "Joana",
					"value": "Joana"
				},
				{
					"name": "Joanna",
					"value": "Joanna"
				},
				{
					"name": "Joey",
					"value": "Joey"
				},
				{
					"name": "Jordi",
					"value": "Jordi"
				},
				{
					"name": "Justin",
					"value": "Justin"
				},
				{
					"name": "Kanya",
					"value": "Kanya"
				},
				{
					"name": "Karl",
					"value": "Karl"
				},
				{
					"name": "Kendra",
					"value": "Kendra"
				},
				{
					"name": "Kimberly",
					"value": "Kimberly"
				},
				{
					"name": "Laila",
					"value": "Laila"
				},
				{
					"name": "Laura",
					"value": "Laura"
				},
				{
					"name": "Lea",
					"value": "Lea"
				},
				{
					"name": "Lekha",
					"value": "Lekha"
				},
				{
					"name": "Liv",
					"value": "Liv"
				},
				{
					"name": "Lotte",
					"value": "Lotte"
				},
				{
					"name": "Lucia",
					"value": "Lucia"
				},
				{
					"name": "Luciana",
					"value": "Luciana"
				},
				{
					"name": "Mads",
					"value": "Mads"
				},
				{
					"name": "Maged",
					"value": "Maged"
				},
				{
					"name": "Maja",
					"value": "Maja"
				},
				{
					"name": "Mariska",
					"value": "Mariska"
				},
				{
					"name": "Marlene",
					"value": "Marlene"
				},
				{
					"name": "Mathieu",
					"value": "Mathieu"
				},
				{
					"name": "Matthew",
					"value": "Matthew"
				},
				{
					"name": "Maxim",
					"value": "Maxim"
				},
				{
					"name": "Mei Jia",
					"value": "Mei-Jia"
				},
				{
					"name": "Melina",
					"value": "Melina"
				},
				{
					"name": "Mia",
					"value": "Mia"
				},
				{
					"name": "Miguel",
					"value": "Miguel"
				},
				{
					"name": "Miren",
					"value": "Miren"
				},
				{
					"name": "Mizuki",
					"value": "Mizuki"
				},
				{
					"name": "Montserrat",
					"value": "Montserrat"
				},
				{
					"name": "Naja",
					"value": "Naja"
				},
				{
					"name": "Nicole",
					"value": "Nicole"
				},
				{
					"name": "Nikos",
					"value": "Nikos"
				},
				{
					"name": "Nora",
					"value": "Nora"
				},
				{
					"name": "Oskar",
					"value": "Oskar"
				},
				{
					"name": "Penelope",
					"value": "Penelope"
				},
				{
					"name": "Raveena",
					"value": "Raveena"
				},
				{
					"name": "Ricardo",
					"value": "Ricardo"
				},
				{
					"name": "Ruben",
					"value": "Ruben"
				},
				{
					"name": "Russell",
					"value": "Russell"
				},
				{
					"name": "Salli",
					"value": "Salli"
				},
				{
					"name": "Satu",
					"value": "Satu"
				},
				{
					"name": "Seoyeon",
					"value": "Seoyeon"
				},
				{
					"name": "Sin Ji",
					"value": "Sin-Ji"
				},
				{
					"name": "Sora",
					"value": "Sora"
				},
				{
					"name": "Takumi",
					"value": "Takumi"
				},
				{
					"name": "Tarik",
					"value": "Tarik"
				},
				{
					"name": "Tatyana",
					"value": "Tatyana"
				},
				{
					"name": "Tessa",
					"value": "Tessa"
				},
				{
					"name": "Tian Tian",
					"value": "Tian-Tian"
				},
				{
					"name": "Vicki",
					"value": "Vicki"
				},
				{
					"name": "Vitoria",
					"value": "Vitoria"
				},
				{
					"name": "Yelda",
					"value": "Yelda"
				},
				{
					"name": "Zeina",
					"value": "Zeina"
				},
				{
					"name": "Zhiyu",
					"value": "Zhiyu"
				},
				{
					"name": "Zuzana",
					"value": "Zuzana"
				}
			],
			"routing": {
				"send": {
					"property": "voice_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Play TTS"
					],
					"operation": [
						"Start Talk"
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
						"Play TTS"
					],
					"operation": [
						"Start Talk"
					]
				}
			}
		},
];
