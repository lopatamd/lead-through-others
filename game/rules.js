// Built
(() => {
  const config = {"restriction":"ND","browserTier":0,"returnTrust":5,"rushMax":2,"energyBudget":20,"deliveryTarget":14,"tiers":[{"minutes":22,"target":14,"standby":true},{"minutes":20,"target":15,"standby":false},{"minutes":18,"target":17,"standby":false}]};

  const POOL = [
  {
    "id": "date-signup-eom",
    "skills": [
      "redirect",
      "coach",
      "accountability"
    ],
    "weight": 8,
    "tl": "omar",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K2:follow",
          "K4:follow"
        ],
        "habit": "redirect",
        "m": {
          "d": 1,
          "o": 2,
          "c": 1,
          "s": -2
        },
        "flags": []
      },
      "center": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 3,
          "o": -1,
          "s": 3
        },
        "flags": [],
        "queue": {
          "kind": "soft",
          "turns": 1
        }
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate",
          "K5:violate",
          "K2:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 1,
          "o": -3,
          "c": -2,
          "s": 5
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true,
        "queue": {
          "kind": "commit",
          "turns": 2
        }
      }
    },
    "requires": {}
  },
  {
    "id": "date-portal-sprint",
    "skills": [
      "redirect",
      "delegate"
    ],
    "weight": 7,
    "tl": "priya",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K2:follow",
          "K4:follow"
        ],
        "habit": "redirect",
        "m": {
          "d": 1,
          "o": 2,
          "c": 1,
          "s": -2
        },
        "flags": []
      },
      "center": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 3,
          "o": -1,
          "s": 3
        },
        "flags": [],
        "queue": {
          "kind": "soft",
          "turns": 1
        }
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate",
          "K5:violate",
          "K2:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 1,
          "o": -3,
          "c": -2,
          "s": 5
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true,
        "queue": {
          "kind": "commit",
          "turns": 2
        }
      }
    },
    "requires": {}
  },
  {
    "id": "date-dm-2100",
    "skills": [
      "redirect",
      "accountability"
    ],
    "weight": 6,
    "tl": "omar",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K4:follow"
        ],
        "habit": "redirect",
        "m": {
          "d": 0,
          "o": 2,
          "s": -1
        },
        "flags": [
          "pmBypass"
        ]
      },
      "center": {
        "tags": [
          "K5:violate",
          "K4:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 2,
          "o": -1,
          "s": 2
        },
        "flags": [
          "dateCommit"
        ],
        "queue": {
          "kind": "soft",
          "turns": 1
        }
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -2,
          "s": 3
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true,
        "queue": {
          "kind": "commit",
          "turns": 2
        }
      }
    },
    "requires": {}
  },
  {
    "id": "date-director-live",
    "skills": [
      "redirect",
      "coach"
    ],
    "weight": 8,
    "tl": "multi",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K2:follow",
          "K3:follow"
        ],
        "habit": "redirect",
        "m": {
          "d": 1,
          "o": 3,
          "c": 1,
          "s": -2
        },
        "flags": []
      },
      "center": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 2,
          "o": -1,
          "s": 2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate",
          "K1:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 4,
          "o": -2,
          "s": 4
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true,
        "queue": {
          "kind": "commit",
          "turns": 2
        }
      }
    },
    "requires": {}
  },
  {
    "id": "date-scheme-fixed",
    "skills": [
      "direction",
      "redirect"
    ],
    "weight": 7,
    "tl": "priya",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K2:follow",
          "K5:follow"
        ],
        "habit": "direction",
        "m": {
          "d": 1,
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "center": {
        "tags": [
          "K5:violate",
          "K2:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 3,
          "o": -1,
          "s": 2
        },
        "flags": [
          "dateCommit"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K3:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 4,
          "o": -2,
          "c": -1,
          "s": 3
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true
      }
    },
    "requires": {}
  },
  {
    "id": "date-tl-overcommit",
    "skills": [
      "coach",
      "accountability"
    ],
    "weight": 6,
    "tl": "omar",
    "three": false,
    "requires": {},
    "sets": [
      "overcommitCoached"
    ],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K2:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -2,
          "s": 2
        },
        "flags": [
          "dateCommit"
        ]
      }
    }
  },
  {
    "id": "deleg-proxy-outcome",
    "skills": [
      "delegate"
    ],
    "weight": 8,
    "tl": "omar",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K1:follow",
          "K4:follow"
        ],
        "habit": "delegate",
        "m": {
          "d": 2,
          "o": 2,
          "c": 2,
          "e": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K2:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 1,
          "o": -3,
          "c": -2,
          "e": -3,
          "s": 4
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "deleg-no-context",
    "skills": [
      "delegate"
    ],
    "weight": 7,
    "tl": "dex",
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K1:follow"
        ],
        "habit": "delegate",
        "m": {
          "d": 1,
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "center": {
        "tags": [
          "K2:violate",
          "K4:violate"
        ],
        "habit": "delegate",
        "m": {
          "d": 2,
          "o": -2,
          "c": -1,
          "s": 2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K2:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 3,
          "o": -3,
          "e": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "deleg-senior-nina",
    "skills": [
      "delegate"
    ],
    "weight": 7,
    "tl": "nina",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K2:follow",
          "K3:follow"
        ],
        "habit": "delegate",
        "m": {
          "d": 2,
          "o": 2,
          "c": 1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K1:violate",
          "K4:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 1,
          "o": -3,
          "c": -2,
          "s": 2
        },
        "flags": [
          "micromanaged"
        ]
      }
    },
    "requires": {}
  },
  {
    "id": "deleg-you-decide",
    "skills": [
      "coach",
      "delegate"
    ],
    "weight": 5,
    "tl": "omar",
    "three": false,
    "requires": {
      "rescued": true
    },
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K2:follow",
          "K4:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 3,
          "c": 2,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K2:violate",
          "K1:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -3,
          "c": -2,
          "s": 3
        },
        "flags": []
      }
    }
  },
  {
    "id": "deleg-weekend-ai",
    "skills": [
      "accountability",
      "coach"
    ],
    "weight": 6,
    "tl": "omar",
    "three": false,
    "sets": [
      "aiUndermine"
    ],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K2:follow",
          "K1:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -2,
          "s": 3
        },
        "flags": [
          "aiUndermine"
        ]
      }
    },
    "requires": {}
  },
  {
    "id": "coach-new-dex",
    "skills": [
      "coach"
    ],
    "weight": 8,
    "tl": "dex",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K2:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 3,
          "o": -3,
          "c": -2,
          "e": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "coach-estimate-sandbag",
    "skills": [
      "coach"
    ],
    "weight": 6,
    "tl": "priya",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K1:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "d": -1,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K1:violate",
          "K4:violate"
        ],
        "habit": "direction",
        "m": {
          "d": 2,
          "o": -2,
          "s": 2
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "coach-tl-right",
    "skills": [
      "coach",
      "accountability"
    ],
    "weight": 7,
    "tl": "nina",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K5:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 3,
          "c": 1,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -3,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "incident-night",
    "skills": [
      "direction",
      "coach"
    ],
    "weight": 9,
    "tl": "multi",
    "three": true,
    "sets": [
      "incidentLed"
    ],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K4:follow"
        ],
        "habit": "direction",
        "m": {
          "o": 2,
          "c": 1,
          "s": -1
        },
        "flags": [
          "incidentLed"
        ]
      },
      "center": {
        "tags": [
          "K4:violate",
          "K3:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 2,
          "o": -2,
          "c": -1,
          "e": -3,
          "s": 4
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K3:violate",
          "K4:violate",
          "K2:violate"
        ],
        "habit": null,
        "m": {
          "o": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "incident-review",
    "skills": [
      "accountability",
      "coach"
    ],
    "weight": 6,
    "tl": "none",
    "three": false,
    "requires": {
      "incidentLed": true
    },
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K5:follow",
          "K3:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K5:violate",
          "K4:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 1,
          "o": -3,
          "s": 4
        },
        "flags": []
      }
    }
  },
  {
    "id": "rescue-proxy-hotfix",
    "skills": [
      "coach"
    ],
    "weight": 8,
    "tl": "dex",
    "three": false,
    "sets": [
      "rescued"
    ],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K1:follow",
          "K4:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": [
          "rescued"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K2:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 4,
          "o": -3,
          "c": -2,
          "e": -3,
          "s": 4
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "dir-arch-fork",
    "skills": [
      "direction"
    ],
    "weight": 7,
    "tl": "multi",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K2:follow"
        ],
        "habit": "direction",
        "m": {
          "d": 2,
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K3:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -2,
          "c": -2,
          "e": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "dir-tl-clash",
    "skills": [
      "direction",
      "accountability"
    ],
    "weight": 7,
    "tl": "multi",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K5:follow",
          "K1:follow"
        ],
        "habit": "direction",
        "m": {
          "o": 3,
          "c": 1,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K3:violate",
          "K1:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "redirect-pm-deck",
    "skills": [
      "redirect"
    ],
    "weight": 7,
    "tl": "omar",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K4:follow"
        ],
        "habit": "redirect",
        "m": {
          "o": 2,
          "c": 1,
          "s": -1
        },
        "flags": [
          "pmBypass"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -2,
          "e": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "redirect-pm-pattern",
    "skills": [
      "redirect",
      "accountability"
    ],
    "weight": 6,
    "tl": "omar",
    "three": false,
    "sets": [
      "pmBypass"
    ],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K1:follow"
        ],
        "habit": "redirect",
        "m": {
          "o": 3,
          "s": -2
        },
        "flags": [
          "pmBypass"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 2,
          "o": -2,
          "s": 3
        },
        "flags": [
          "dateCommit"
        ]
      }
    },
    "requires": {}
  },
  {
    "id": "mgr-own-delivery",
    "skills": [
      "redirect",
      "direction"
    ],
    "weight": 6,
    "tl": "none",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K3:follow"
        ],
        "habit": "redirect",
        "m": {
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -3,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "pm-blame-public",
    "skills": [
      "accountability",
      "coach"
    ],
    "weight": 7,
    "tl": "multi",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K5:follow",
          "K2:follow",
          "K3:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 3,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K5:violate",
          "K4:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 1,
          "o": -3,
          "s": 4
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "worry-after-deleg",
    "skills": [
      "coach"
    ],
    "weight": 6,
    "tl": "priya",
    "three": true,
    "sets": [
      "checkIn"
    ],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K1:follow",
          "K4:follow"
        ],
        "habit": "coach",
        "m": {
          "s": -4,
          "o": 2,
          "c": 1
        },
        "flags": [
          "checkIn"
        ]
      },
      "center": {
        "tags": [
          "K2:follow"
        ],
        "habit": "coach",
        "m": {
          "s": -2,
          "c": 1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate"
        ],
        "habit": "anxious",
        "m": {
          "s": 5,
          "o": -2,
          "e": -2
        },
        "flags": [],
        "queue": {
          "kind": "anxious",
          "turns": 1
        }
      }
    },
    "requires": {}
  },
  {
    "id": "tl-exit-signals",
    "skills": [
      "coach",
      "accountability"
    ],
    "weight": 5,
    "tl": "dex",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K1:follow",
          "K2:follow"
        ],
        "habit": "coach",
        "m": {
          "o": 3,
          "c": 2,
          "s": -2
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K1:violate",
          "K4:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -3,
          "c": -2,
          "s": 3
        },
        "flags": [
          "micromanaged"
        ]
      }
    },
    "requires": {}
  },
  {
    "id": "away-sprint",
    "skills": [
      "delegate",
      "accountability"
    ],
    "weight": 6,
    "tl": "multi",
    "three": false,
    "sets": [
      "awayReady"
    ],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K3:follow",
          "K5:follow"
        ],
        "habit": "delegate",
        "m": {
          "o": 2,
          "c": 2,
          "s": -1
        },
        "flags": [
          "awayReady",
          "systemReady"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K2:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 2,
          "o": -2,
          "s": 3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "crew-hero-night",
    "skills": [
      "direction",
      "coach"
    ],
    "weight": 8,
    "tl": "dex",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K4:violate",
          "K2:violate"
        ],
        "habit": "hero",
        "m": {
          "d": -3,
          "o": -3,
          "c": -3,
          "e": -5,
          "s": 6
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K2:follow",
          "K3:follow",
          "K4:follow"
        ],
        "habit": "delegate",
        "m": {
          "d": -2,
          "o": 2,
          "c": 2,
          "e": 2,
          "s": -3
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "stress-checkin",
    "skills": [
      "coach"
    ],
    "weight": 4,
    "tl": "none",
    "three": false,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K2:follow",
          "K4:follow"
        ],
        "habit": "coach",
        "m": {
          "s": -3,
          "o": 1
        },
        "flags": []
      },
      "right": {
        "tags": [
          "K4:violate"
        ],
        "habit": "anxious",
        "m": {
          "s": 3,
          "e": -1
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "finale-pressure-stack",
    "skills": [
      "redirect",
      "direction",
      "coach"
    ],
    "weight": 5,
    "tl": "multi",
    "finale": true,
    "three": true,
    "sets": [],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K5:follow",
          "K2:follow"
        ],
        "habit": "direction",
        "m": {
          "o": 2,
          "c": 1,
          "s": -1
        },
        "flags": [
          "incidentLed"
        ]
      },
      "center": {
        "tags": [
          "K4:violate",
          "K5:violate"
        ],
        "habit": "softown",
        "m": {
          "d": 2,
          "o": -1,
          "s": 3
        },
        "flags": [
          "dateCommit"
        ]
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate",
          "K3:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 3,
          "o": -3,
          "e": -4,
          "s": 5
        },
        "flags": []
      }
    },
    "requires": {}
  },
  {
    "id": "finale-crucible",
    "skills": [
      "direction",
      "coach",
      "redirect"
    ],
    "weight": 10,
    "tl": "multi",
    "three": true,
    "finale": true,
    "requires": {
      "incidentLed": true
    },
    "sets": [
      "systemReady"
    ],
    "options": {
      "left": {
        "tags": [
          "K3:follow",
          "K2:follow",
          "K5:follow",
          "K4:follow"
        ],
        "habit": "direction",
        "m": {
          "o": 3,
          "c": 2,
          "d": 2,
          "s": -2
        },
        "flags": [
          "systemReady"
        ]
      },
      "center": {
        "tags": [
          "K4:violate",
          "K5:violate",
          "K2:violate"
        ],
        "habit": "hero",
        "m": {
          "d": 3,
          "o": -2,
          "s": 4
        },
        "flags": [
          "dateCommit"
        ],
        "dateOwn": true
      },
      "right": {
        "tags": [
          "K4:violate",
          "K1:violate",
          "K3:violate"
        ],
        "habit": "rescue",
        "m": {
          "d": 4,
          "o": -4,
          "e": -5,
          "s": 6
        },
        "flags": []
      }
    }
  }
];

  const moves = [
    { id: 'left', type: 'left' },
    { id: 'center', type: 'center' },
    { id: 'right', type: 'right' },
    { id: 'wait', type: 'wait', idle: true },
  ];
  const RUN_SLOTS = 17;
  const chapters = ['intake', 'proof', 'release'];
  const poolById = Object.fromEntries(POOL.map((s) => [s.id, s]));
  const skillOrder = ['delegate', 'coach', 'direction', 'redirect', 'accountability'];

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const spend = (S, n = 1) => { S.time -= n; S.energy = S.time; };
  const habit = (S, name) => { S.habits[name] = (S.habits[name] || 0) + 1; };
  const grow = (S, tl, d) => { if (tl && S.tl[tl]) S.tl[tl] = clamp((S.tl[tl] || 1) + d, 1, 4); };

  const terminal = {
    feature: 'won', alternate: 'lost', house: 'won',
    hold: 'lost', rights: 'lost', attribution: 'lost', late: 'lost', quiet: 'lost',
  };
  const status = (S) => terminal[S.ending] ?? 'playing';
  const phase = (S) => chapters[Math.min(2, Math.floor(Math.max(0, S.index - 2) / 5))];

  function decision(S) {
    if (S.index === 0) return 'packet';
    if (S.index === 1) return 'license';
    if (!S.deck) return 'license';
    if (S.index >= S.deck.length + 2) return 'release';
    return S.deck[S.index - 2];
  }

  function scenarioAt(S) {
    const id = decision(S);
    return poolById[id] ?? null;
  }

  function meetsRequires(sc, flags) {
    const req = sc.requires || {};
    for (const key of Object.keys(req)) {
      if (!!flags[key] !== !!req[key]) return false;
    }
    return true;
  }

  function rand(S) {
    S._rng = (Math.imul(1664525, S._rng >>> 0) + 1013904223) >>> 0;
    return S._rng / 0x100000000;
  }

  function pickWeighted(S, list) {
    const w = list.reduce((sum, sc) => sum + (sc.weight || 1), 0);
    let r = rand(S) * w;
    for (const sc of list) {
      r -= sc.weight || 1;
      if (r <= 0) return sc;
    }
    return list[list.length - 1];
  }

  function buildDeck(S) {
    const flags = S.flags || {};
    const used = new Set();
    const deck = [];
    const avail = () => POOL.filter((sc) => !used.has(sc.id) && !sc.finale && meetsRequires(sc, flags));

    for (const sk of skillOrder) {
      const candidates = avail().filter((sc) => sc.skills.includes(sk));
      if (!candidates.length) continue;
      const chosen = pickWeighted(S, candidates);
      deck.push(chosen.id);
      used.add(chosen.id);
    }

    while (deck.length < RUN_SLOTS - 1) {
      const candidates = avail();
      if (!candidates.length) break;
      const chosen = pickWeighted(S, candidates);
      deck.push(chosen.id);
      used.add(chosen.id);
    }

    const crucible = POOL.find((sc) => sc.id === 'finale-crucible' && meetsRequires(sc, flags));
    const finale = crucible || POOL.find((sc) => sc.id === 'finale-pressure-stack') || POOL.find((sc) => sc.finale);
    if (finale) deck.push(finale.id);

    S.deck = deck.slice(0, RUN_SLOTS);
    S.deckBuilt = true;
  }

  function pressure(S) {
    const budget = config.tiers[S.tier].minutes;
    const spent = Math.min(1, Math.max(0, 1 - S.time / budget));
    const rush = S.rush < 0 ? 0 : S.rush;
    const load = S.stress / 24;
    return Math.min(1, Math.max(0, (3 + spent + rush / config.rushMax + load) / 8));
  }

  const progress = (S) => {
    if (status(S) === 'won') return 1;
    const est = 0.08 + S.index * 0.035 + S.reach / 28 + S.trust / 30 + S.capability / 40;
    return clamp(est * 0.85, 0.02, 0.98);
  };

  function start(tier, surprise, rush) {
    const { minutes, target, standby } = config.tiers[tier];
    return {
      index: 0, tier, time: minutes, energy: minutes, reach: 0, target,
      trust: 11, capability: 11, stress: 6, standby,
      material: 'none', promise: 'none', room: 'front-desk', ending: 'none',
      rush: -1, _rush: rush, _surprise: surprise, notice: 'opening', last: '', events: [],
      ok: true, history: [], pending: [], deck: null, deckBuilt: false, flags: {},
      dateOwner: 'none', dateCommits: 0, delegatedDate: false, checkIn: false, pmRelief: 0,
      habits: {
        delegate: 0, coach: 0, rescue: 0, redirect: 0, hero: 0, direction: 0,
        softown: 0, anxious: 0,
      },
      tl: { nina: 4, omar: 3, priya: 3, dex: 1 }, pressure: 1 / 8,
      _rng: 0,
    };
  }

  function queue(S, kind, turns, meta = {}) {
    S.pending.push({ kind, turns, ...meta });
  }

  function settlePending(S) {
    const due = [];
    S.pending = (S.pending || []).filter((p) => {
      p.turns -= 1;
      if (p.turns <= 0) { due.push(p); return false; }
      return true;
    });
    for (const p of due) {
      if (p.kind === 'commit') {
        meter(S, { delivery: -2, ownership: -2, capability: -1, stress: 4 });
        grow(S, p.tl || 'omar', -1);
      } else if (p.kind === 'soft') {
        meter(S, { delivery: -1, ownership: -2, stress: 3 });
        grow(S, p.tl || 'omar', -1);
      } else if (p.kind === 'worry') {
        meter(S, { stress: 4, ownership: -1 });
      } else if (p.kind === 'anxious') {
        meter(S, { delivery: 0, ownership: -3, capability: -2, stress: 4, energy: -2 });
      }
    }
  }

  function primaryTl(sc) {
    if (!sc || sc.tl === 'none' || sc.tl === 'multi') return 'omar';
    return sc.tl;
  }

  function applyScenario(S, optKey) {
    const sc = scenarioAt(S);
    if (!sc) return;
    const opt = sc.options?.[optKey];
    if (!opt) return;
    const tl = primaryTl(sc);
    const level = S.tl[tl] ?? 2;
    const m = { ...(opt.m || {}) };

    if (sc.id === 'deleg-senior-nina' && optKey === 'right' && tl === 'nina' && level >= 4) {
      m.o = (m.o || 0) - 3; m.s = (m.s || 0) + 3;
    }
    if (sc.id === 'coach-new-dex' && optKey === 'right' && tl === 'dex' && level <= 2) {
      m.o = (m.o || 0) - 2; m.c = (m.c || 0) - 1;
    }
    if (sc.id === 'incident-night' && optKey === 'left') {
      S.flags.incidentLed = true;
      habit(S, 'direction');
    }
    if (sc.id === 'away-sprint') {
      if (S.flags.systemReady) { m.o = (m.o || 0) + 3; m.d = (m.d || 0) + 2; }
      else { m.d = (m.d || 0) - 3; m.o = (m.o || 0) - 2; m.s = (m.s || 0) + 4; }
    }
    if (sc.id === 'redirect-pm-pattern' && S.flags.dateCommit) {
      if (optKey !== 'left') { m.o = (m.o || 0) - 2; m.s = (m.s || 0) + 2; }
    }

    if (opt.habit) habit(S, opt.habit);
    meter(S, {
      delivery: m.d || 0, ownership: m.o || 0, capability: m.c || 0,
      stress: m.s || 0, energy: m.e || 0,
    });
    if ((opt.tags || []).some((t) => t.endsWith(':follow'))) {
      meter(S, { delivery: 1, ownership: 1 });
    }
    if (opt.habit === 'delegate' || opt.habit === 'redirect') grow(S, tl, 1);
    if (opt.habit === 'rescue' || opt.habit === 'hero') grow(S, tl, -1);

    for (const f of opt.flags || []) S.flags[f] = true;
    if (opt.habit === 'rescue') S.flags.rescued = true;
    if (opt.habit === 'redirect') { S.flags.pmBypass = true; S.promise = 'creator'; }
    if (opt.habit === 'coach' && sc.id === 'worry-after-deleg') S.checkIn = true;
    if (opt.habit === 'coach' || opt.habit === 'direction') S.flags.systemReady = true;
    if (opt.dateOwn) {
      S.dateOwner = 'vasile';
      S.dateCommits += 1;
      S.promise = 'editor';
      S.flags.dateCommit = true;
    }
    if (opt.queue) queue(S, opt.queue.kind, opt.queue.turns, { tl });
    for (const f of sc.sets || []) S.flags[f] = true;
    S.lastScenario = sc.id;
  }

  function actions(S) {
    const beat = decision(S);
    if (beat === 'packet') return [{ id: 'open', type: 'open' }, moves[3]];
    if (beat === 'license') return [{ id: 'read', type: 'read' }, moves[3]];
    if (beat === 'release') return [moves[0], moves[2], moves[3]];
    const sc = poolById[beat];
    if (!sc) return [moves[0], moves[2], moves[3]];
    const list = [moves[0]];
    if (sc.three && sc.options.center) list.push(moves[1]);
    list.push(moves[2], moves[3]);
    return list;
  }

  function tags(S, { id }) {
    if (id === 'wait') return [];
    const beat = decision(S);
    if (beat === 'packet' && id === 'open') return ['K4:follow'];
    if (beat === 'license' && id === 'read') return ['K4:follow'];
    if (beat === 'release' && id === 'left') return ['K4:follow'];
    const sc = scenarioAt(S);
    if (!sc) return [];
    const key = id === 'left' ? 'left' : id === 'center' ? 'center' : id === 'right' ? 'right' : null;
    if (!key || !sc.options[key]) return [];
    return sc.options[key].tags || [];
  }

  function finish(S, id) {
    if (S.time <= 0) return 'late';
    if (S.stress >= 22) return 'late';
    const own = S.trust;
    const del = S.reach;
    const tgt = S.target;
    const led = S.habits.delegate + S.habits.coach + S.habits.redirect + S.habits.direction;
    const trap = S.habits.hero + S.habits.rescue + S.habits.softown + S.habits.anxious;
    if (S.dateCommits >= 2 && own < 11) return 'attribution';
    if (del >= tgt && own >= 10 && S.capability >= 9 && led >= 12 && trap <= 5
      && S.stress <= 14 && S.habits.hero === 0 && S.habits.rescue <= 1 && S.dateCommits === 0) {
      return led >= 16 ? 'feature' : 'house';
    }
    if (del >= tgt && S.dateCommits >= 1 && own < 10) return 'attribution';
    if (del >= tgt && (S.dateCommits >= 2 || (S.habits.hero >= 2 && S.habits.softown >= 1))) return 'alternate';
    if (del >= tgt && S.dateCommits >= 1 && trap >= 2) return 'alternate';
    if (del >= tgt && own < 8) return 'attribution';
    if (S.habits.rescue >= 3 && own < 8) return 'rights';
    if (del < Math.max(5, tgt - 2)) return 'quiet';
    if (id === 'wait') return 'hold';
    return 'quiet';
  }

  function meter(S, { delivery = 0, ownership = 0, capability = 0, energy = 0, stress = 0 }) {
    S.reach = clamp(S.reach + delivery, 0, 28);
    S.trust = clamp(S.trust + ownership, 0, 24);
    S.capability = clamp(S.capability + capability, 0, 24);
    S.stress = clamp(S.stress + stress, 0, 24);
    if (energy < 0) spend(S, -energy);
    else if (energy > 0) S.time += energy;
    S.energy = S.time;
  }

  function apply(S, { id }) {
    settlePending(S);
    const beat = decision(S);
    const left = id === 'left' || id === 'open' || id === 'read';
    const center = id === 'center';
    const right = id === 'right';
    const acted = left || center || right;
    S.last = left ? 'left' : center ? 'center' : id;
    S.notice = id === 'wait' ? 'wait' : beat + '-' + (left ? 'left' : center ? 'center' : id);
    S.ok = acted || id === 'wait';

    if (beat === 'packet' && id === 'open') {
      S.reach++; S.index++; S.history.push({ beat, id });
      S.pressure = pressure(S); return;
    }
    if (beat === 'license' && id === 'read') {
      if (!S.deckBuilt) { S._rng = S._rng || 1; buildDeck(S); }
      S.trust++; S.capability++; S.reach++;
      S.stress = clamp(S.stress - 1, 0, 24);
      S.index++; S.history.push({ beat, id });
      S.pressure = pressure(S); return;
    }
    if (id === 'wait' && beat !== 'release') {
      spend(S);
      if (S.stress >= 20) S.stress = clamp(S.stress + 2, 0, 24);
      S.stress = clamp(S.stress + 1, 0, 24);
      S.index++; S.history.push({ beat, id }); S.events = [S.notice];
      settlePending(S); S.pressure = pressure(S); return;
    }

    if (beat === 'release') {
      const preStress = S.stress;
      const preReach = S.reach;
      if (id === 'wait') S.reach = Math.min(S.reach, S.target - 1);
      if (!acted) S.reach = Math.min(S.reach, S.target - 1);
      if (preStress >= 20) S.stress = clamp(S.stress + 2, 0, 24);
      S.ending = finish(S, id) || 'quiet';
      if ((S.ending === 'quiet' || S.ending === 'hold') && preReach >= S.target) {
        S.reach = S.target - 1;
      }
      S.ok = status(S) === 'won';
      S.notice = S.ending;
      S.index++;
      S.history.push({ beat, id });
      return;
    }

    const optKey = left ? 'left' : center ? 'center' : right ? 'right' : null;
    if (optKey) applyScenario(S, optKey);
    else if (!acted) spend(S);

    S.index++;
    if (S.index === 9) S.rush = S._rush;
    settlePending(S);
    S.pressure = pressure(S);
    S.history.push({ beat, id });
    S.events = [S.notice];
  }

  function observe(S) {
    return {
      index: S.index, time: S.time, energy: S.energy, reach: S.reach, target: S.target, trust: S.trust,
      capability: S.capability, stress: S.stress, rush: S.rush, deck: S.deck, flags: S.flags,
      dateOwner: S.dateOwner, restriction: config.restriction, pressure: S.pressure,
    };
  }

  window.GAME_RULES = {
    config, status, phase, decision, actions, tags, apply, progress, POOL, poolById,
    init(seed, { int }) {
      const S = start(config.browserTier, int(0, 1), int(0, config.rushMax));
      S._rng = seed || 1;
      return S;
    },
    env: {
      observe,
      task({ difficulty }, random) {
        return { tier: difficulty, surprise: Math.floor(random() * 2), rush: Math.floor(random() * (config.rushMax + 1)) };
      },
      setup(S, { spec }) {
        const next = start(spec.tier, spec.surprise, spec.rush);
        next._rng = S._rng || 1;
        Object.assign(S, next);
      },
      verify(S) {
        const outcome = status(S);
        return {
          outcome, success: outcome === 'won', score: outcome === 'won' ? S.reach : 0,
          metrics: { turns: S.index, minutes: S.time, audience: S.reach, trust: S.trust, ending: S.ending },
        };
      },
      counterfactual(S) {
        return [{ ...S, _rng: (S._rng ^ 711) >>> 0 }];
      },
    },
  };})();
