import type { AppSpec } from '@/appkit/types';

export const SPEC: AppSpec = {
  "app": {
    "name": "bustrackr",
    "title": "NUML Smart Bus Management System",
    "description": "Transport portal of the National University of Modern Languages, Multan Campus.",
    "currency": "PKR",
    "locale": "en-GB",
    "timezone": "Asia/Karachi",
    "center": [
      30.1984,
      71.4687
    ]
  },
  "brand": {
    "name": "NUML Smart Bus",
    "tagline": "Multan Campus",
    "logoIcon": "Bus"
  },
  "theme": {
    "preset": "nature",
    "font": "figtree",
    "mode": "light",
    "radius": "md"
  },
  "design": {
    "palette": true,
    "labels": "normal",
    "header": {
      "layout": "classic",
      "logo": "mark"
    },
    "footer": {
      "tone": "light"
    },
    "productCard": {
      "style": "standard",
      "image": "square"
    },
    "sections": {
      "align": "left"
    },
    "console": {
      "nav": "topbar",
      "sidebar": "dark"
    },
    "account": {
      "nav": "tabs"
    },
    "house": {
      "tabMore": "account",
      "brandMark": "none",
      "formActions": "start",
      "back": "link",
      "smallPrint": "plain"
    }
  },
  "auth": {
    "signInPage": "sign-in",
    "registerPage": "sign-up",
    "landing": [
      {
        "roles": [
          "STUDENT"
        ],
        "page": "student-home"
      },
      {
        "roles": [
          "ADMIN"
        ],
        "page": "office-home"
      },
      {
        "roles": [
          "TRANSPORT_HEAD"
        ],
        "page": "office-home"
      },
      {
        "roles": [
          "DRIVER"
        ],
        "page": "driver-home"
      }
    ],
    "demoAccounts": []
  },
  "roles": [
    {
      "name": "ADMIN",
      "label": "Administrator",
      "staff": true
    },
    {
      "name": "USER",
      "label": "User",
      "staff": false
    },
    {
      "name": "STUDENT",
      "label": "Student",
      "staff": false
    },
    {
      "name": "TRANSPORT_HEAD",
      "label": "Transport Head",
      "staff": true
    },
    {
      "name": "DRIVER",
      "label": "Driver",
      "staff": true
    }
  ],
  "account": {
    "reset": true,
    "magicLink": false,
    "twoFactor": {
      "offered": false,
      "require": []
    },
    "deleteAccount": true,
    "admin": [
      "TRANSPORT_HEAD",
      "ADMIN"
    ],
    "invite": {
      "by": [
        "TRANSPORT_HEAD",
        "ADMIN"
      ],
      "roles": [
        "ADMIN",
        "DRIVER",
        "TRANSPORT_HEAD"
      ]
    },
    "verify": []
  },
  "console": {
    "roles": [
      "TRANSPORT_HEAD",
      "ADMIN"
    ],
    "workspace": false
  },
  "recordPages": {
    "EmergencyContact": "/my/contacts/[id]/edit",
    "Student": "/office/students/[id]/edit",
    "TransportApplication": "/office/applications/[id]/issue",
    "FeeVoucher": "/office/vouchers/[id]",
    "BusCard": "/office/cards/[id]",
    "Bus": "/office/buses/[id]",
    "Driver": "/office/drivers/[id]",
    "Route": "/office/routes/[id]",
    "Trip": "/driver/trips/[id]",
    "GpsLog": "/office/gps-logs/[id]",
    "Complaint": "/office/complaints/[id]",
    "BusIssue": "/driver/issues/[id]",
    "MaintenanceLog": "/office/maintenance/[id]"
  },
  "surfaces": {
    "entry": {
      "id": "entry",
      "layout": "storefront",
      "access": "public",
      "basePath": "/",
      "home": "sign-in",
      "canvas": "plain"
    },
    "student": {
      "id": "student",
      "layout": "account",
      "access": [
        "STUDENT"
      ],
      "basePath": "/my",
      "home": "student-home",
      "menu": "student",
      "canvas": "tinted"
    },
    "office": {
      "id": "office",
      "layout": "console",
      "access": [
        "ADMIN",
        "TRANSPORT_HEAD"
      ],
      "basePath": "/office",
      "home": "office-home",
      "menu": "office",
      "canvas": "tinted"
    },
    "driver": {
      "id": "driver",
      "layout": "console",
      "access": [
        "DRIVER"
      ],
      "basePath": "/driver",
      "home": "driver-home",
      "menu": "driver",
      "canvas": "tinted"
    }
  },
  "navbar": {
    "links": [],
    "account": {
      "signedOut": [
        {
          "label": "Sign in",
          "page": "sign-in",
          "icon": "Bus"
        }
      ],
      "byRole": [
        {
          "roles": [
            "STUDENT"
          ],
          "links": [
            {
              "label": "My profile",
              "page": "student-profile",
              "icon": "GraduationCap"
            },
            {
              "label": "Emergency contacts",
              "page": "student-contacts",
              "icon": "Phone"
            },
            {
              "label": "Account settings",
              "page": "student-settings",
              "icon": "Settings"
            }
          ]
        },
        {
          "roles": [
            "ADMIN"
          ],
          "links": [
            {
              "label": "Account settings",
              "page": "office-settings",
              "icon": "Settings"
            }
          ]
        },
        {
          "roles": [
            "TRANSPORT_HEAD"
          ],
          "links": [
            {
              "label": "Account settings",
              "page": "office-settings",
              "icon": "Settings"
            }
          ]
        },
        {
          "roles": [
            "DRIVER"
          ],
          "links": [
            {
              "label": "Account settings",
              "page": "driver-settings",
              "icon": "Settings"
            }
          ]
        },
        {
          "roles": [
            "TRANSPORT_HEAD",
            "ADMIN"
          ],
          "links": [
            {
              "label": "Data console",
              "page": "@console",
              "icon": "LayoutGrid"
            }
          ]
        }
      ]
    }
  },
  "footer": {
    "note": "Transport Department, NUML Multan Campus",
    "about": "Bus routes, applications, digital bus cards and live bus tracking for NUML Multan Campus.",
    "columns": [],
    "social": [],
    "payments": [],
    "trust": []
  },
  "menus": {
    "student": [
      {
        "label": "Overview",
        "items": [
          {
            "label": "Dashboard",
            "page": "student-home",
            "icon": "LayoutDashboard"
          },
          {
            "label": "Track my bus",
            "page": "student-track",
            "icon": "MapPinned"
          },
          {
            "label": "My bus card",
            "page": "student-card",
            "icon": "IdCard"
          }
        ]
      },
      {
        "label": "Transport",
        "items": [
          {
            "label": "Bus routes",
            "page": "student-routes",
            "icon": "Route"
          },
          {
            "label": "Applications",
            "page": "student-applications",
            "icon": "ClipboardList"
          },
          {
            "label": "Fee vouchers",
            "page": "student-vouchers",
            "icon": "Receipt"
          }
        ]
      },
      {
        "label": "Support",
        "items": [
          {
            "label": "Complaints",
            "page": "student-complaints",
            "icon": "MessageSquareWarning"
          },
          {
            "label": "Notifications",
            "page": "student-notifications",
            "icon": "Bell",
            "badge": "unread"
          }
        ]
      },
      {
        "label": "My account",
        "items": [
          {
            "label": "My profile",
            "page": "student-profile",
            "icon": "GraduationCap"
          },
          {
            "label": "Emergency contacts",
            "page": "student-contacts",
            "icon": "Phone"
          },
          {
            "label": "Account settings",
            "page": "student-settings",
            "icon": "Settings"
          }
        ]
      }
    ],
    "office": [
      {
        "label": "Overview",
        "items": [
          {
            "label": "Dashboard",
            "page": "office-home",
            "icon": "LayoutDashboard"
          },
          {
            "label": "Live bus tracking",
            "page": "office-fleet-map",
            "icon": "MapPinned"
          }
        ]
      },
      {
        "label": "Student services",
        "items": [
          {
            "label": "Students",
            "page": "office-students",
            "icon": "GraduationCap",
            "badge": {
              "entity": "Student",
              "states": [
                "AWAITING_APPROVAL"
              ]
            }
          },
          {
            "label": "Applications",
            "page": "office-applications",
            "icon": "ClipboardList",
            "badge": {
              "entity": "TransportApplication",
              "states": [
                "PENDING"
              ]
            }
          },
          {
            "label": "Fee vouchers",
            "page": "office-vouchers",
            "icon": "Receipt",
            "badge": {
              "entity": "FeeVoucher",
              "states": [
                "UPLOADED"
              ]
            }
          },
          {
            "label": "Bus cards",
            "page": "office-cards",
            "icon": "IdCard"
          },
          {
            "label": "Complaints",
            "page": "office-complaints",
            "icon": "MessageSquareWarning",
            "badge": {
              "entity": "Complaint",
              "states": [
                "OPEN"
              ]
            }
          }
        ]
      },
      {
        "label": "Routes and trips",
        "items": [
          {
            "label": "Routes",
            "page": "office-routes",
            "icon": "Route"
          },
          {
            "label": "Bus stops",
            "page": "office-route-stops",
            "icon": "MapPin"
          },
          {
            "label": "Timetable",
            "page": "office-schedules",
            "icon": "CalendarClock"
          },
          {
            "label": "Trips",
            "page": "office-trips",
            "icon": "CalendarDays"
          },
          {
            "label": "Buses on routes",
            "page": "office-route-assignments",
            "icon": "Waypoints"
          }
        ]
      },
      {
        "label": "Fleet",
        "items": [
          {
            "label": "Buses",
            "page": "office-buses",
            "icon": "BusFront"
          },
          {
            "label": "Drivers",
            "page": "office-drivers",
            "icon": "UserCog"
          },
          {
            "label": "Driver assignments",
            "page": "office-assignments",
            "icon": "UserCheck"
          },
          {
            "label": "Maintenance",
            "page": "office-maintenance",
            "icon": "Wrench"
          },
          {
            "label": "Bus issues",
            "page": "office-issues",
            "icon": "TriangleAlert",
            "badge": {
              "entity": "BusIssue",
              "states": [
                "OPEN"
              ]
            }
          }
        ]
      },
      {
        "label": "GPS tracking",
        "items": [
          {
            "label": "Connect phones",
            "page": "office-phones",
            "icon": "Smartphone"
          },
          {
            "label": "GPS devices",
            "page": "office-devices",
            "icon": "Satellite"
          },
          {
            "label": "Latest positions",
            "page": "office-live-locations",
            "icon": "Radio"
          },
          {
            "label": "Location history",
            "page": "office-gps-logs",
            "icon": "History"
          }
        ]
      },
      {
        "label": "Communication",
        "items": [
          {
            "label": "Announcements",
            "page": "office-announcements",
            "icon": "Megaphone"
          },
          {
            "label": "Notifications",
            "page": "office-notifications",
            "icon": "Bell",
            "badge": "unread"
          }
        ]
      },
      {
        "label": "Administration",
        "items": [
          {
            "label": "Reports",
            "page": "office-reports",
            "icon": "ChartColumn"
          },
          {
            "label": "Performance",
            "page": "head-performance",
            "icon": "Gauge",
            "roles": [
              "TRANSPORT_HEAD"
            ]
          },
          {
            "label": "People and access",
            "page": "office-people",
            "icon": "Users"
          },
          {
            "label": "Audit log",
            "page": "head-audit-log",
            "icon": "ScrollText",
            "roles": [
              "TRANSPORT_HEAD"
            ]
          },
          {
            "label": "System settings",
            "page": "head-settings",
            "icon": "SlidersHorizontal",
            "roles": [
              "TRANSPORT_HEAD"
            ]
          },
          {
            "label": "Data console",
            "href": "/console",
            "icon": "LayoutGrid"
          },
          {
            "label": "System mailbox",
            "href": "/dev/mailbox",
            "icon": "Mail",
            "roles": [
              "ADMIN"
            ]
          },
          {
            "label": "Account settings",
            "page": "office-settings",
            "icon": "Settings"
          }
        ]
      }
    ],
    "driver": [
      {
        "label": "Today",
        "items": [
          {
            "label": "Dashboard",
            "page": "driver-home",
            "icon": "LayoutDashboard"
          },
          {
            "label": "My trips",
            "page": "driver-trips",
            "icon": "CalendarDays"
          },
          {
            "label": "Share my location",
            "page": "driver-location",
            "icon": "Smartphone"
          }
        ]
      },
      {
        "label": "Bus and route",
        "items": [
          {
            "label": "Routes",
            "page": "driver-routes",
            "icon": "Route"
          },
          {
            "label": "Report an issue",
            "page": "driver-issue-new",
            "icon": "TriangleAlert"
          },
          {
            "label": "My reports",
            "page": "driver-issues",
            "icon": "ClipboardList"
          }
        ]
      },
      {
        "label": "Updates",
        "items": [
          {
            "label": "Announcements",
            "page": "driver-announcements",
            "icon": "Megaphone"
          },
          {
            "label": "Notifications",
            "page": "driver-notifications",
            "icon": "Bell",
            "badge": "unread"
          },
          {
            "label": "Account settings",
            "page": "driver-settings",
            "icon": "Settings"
          }
        ]
      }
    ]
  },
  "pages": {
    "sign-in": {
      "id": "sign-in",
      "surface": "entry",
      "path": "/",
      "title": "Sign in",
      "layout": "auth",
      "load": {},
      "blocks": [],
      "view": true
    },
    "sign-up": {
      "id": "sign-up",
      "surface": "entry",
      "path": "/sign-up",
      "title": "Student sign-up",
      "layout": "auth",
      "load": {},
      "blocks": [],
      "view": true
    },
    "verify-card": {
      "id": "verify-card",
      "surface": "entry",
      "path": "/verify/[code]",
      "title": "Verify bus card",
      "layout": "narrow",
      "load": {
        "card": {
          "entity": "BusCard",
          "source": "public",
          "by": {
            "qrCode": "$param.code"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "student-home": {
      "id": "student-home",
      "surface": "student",
      "path": "/my",
      "title": "Dashboard",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-routes": {
      "id": "student-routes",
      "surface": "student",
      "path": "/my/routes",
      "title": "Bus routes",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-route": {
      "id": "student-route",
      "surface": "student",
      "path": "/my/routes/[id]",
      "title": "{$page.route.routeCode} · {$page.route.name}",
      "layout": "wide",
      "load": {
        "route": {
          "entity": "Route",
          "by": {
            "id": "$params.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "student-applications": {
      "id": "student-applications",
      "surface": "student",
      "path": "/my/applications",
      "title": "My applications",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-application-new": {
      "id": "student-application-new",
      "surface": "student",
      "path": "/my/applications/new",
      "title": "Apply for transport",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-application": {
      "id": "student-application",
      "surface": "student",
      "path": "/my/applications/[id]",
      "title": "Application {$page.app.reference}",
      "layout": "wide",
      "load": {
        "app": {
          "entity": "TransportApplication",
          "by": {
            "id": "$params.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "student-vouchers": {
      "id": "student-vouchers",
      "surface": "student",
      "path": "/my/vouchers",
      "title": "My fee vouchers",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-voucher-new": {
      "id": "student-voucher-new",
      "surface": "student",
      "path": "/my/vouchers/new",
      "title": "Upload a voucher",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-card": {
      "id": "student-card",
      "surface": "student",
      "path": "/my/card",
      "title": "My bus card",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-track": {
      "id": "student-track",
      "surface": "student",
      "path": "/my/track",
      "title": "Track my bus",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-contacts": {
      "id": "student-contacts",
      "surface": "student",
      "path": "/my/contacts",
      "title": "Emergency contacts",
      "layout": "narrow",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-contact-new": {
      "id": "student-contact-new",
      "surface": "student",
      "path": "/my/contacts/new",
      "title": "Add a contact",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-contact-edit": {
      "id": "student-contact-edit",
      "surface": "student",
      "path": "/my/contacts/[id]/edit",
      "title": "Edit contact",
      "layout": "wide",
      "load": {
        "c": {
          "entity": "EmergencyContact",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "student-complaints": {
      "id": "student-complaints",
      "surface": "student",
      "path": "/my/complaints",
      "title": "My complaints",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-complaint-new": {
      "id": "student-complaint-new",
      "surface": "student",
      "path": "/my/complaints/new",
      "title": "File a complaint",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-complaint": {
      "id": "student-complaint",
      "surface": "student",
      "path": "/my/complaints/[id]",
      "title": "Complaint {$page.c.reference}",
      "layout": "narrow",
      "load": {
        "c": {
          "entity": "Complaint",
          "by": {
            "id": "$params.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "student-profile": {
      "id": "student-profile",
      "surface": "student",
      "path": "/my/profile",
      "title": "My profile",
      "layout": "wide",
      "load": {
        "me": {
          "principal": "Student",
          "detail": true
        }
      },
      "blocks": [],
      "view": true
    },
    "student-profile-edit": {
      "id": "student-profile-edit",
      "surface": "student",
      "path": "/my/profile/edit",
      "title": "Edit my details",
      "layout": "wide",
      "load": {
        "me": {
          "principal": "Student"
        }
      },
      "blocks": [],
      "view": true
    },
    "student-notifications": {
      "id": "student-notifications",
      "surface": "student",
      "path": "/my/notifications",
      "title": "Notifications",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "student-settings": {
      "id": "student-settings",
      "surface": "student",
      "path": "/my/settings",
      "title": "Account settings",
      "layout": "narrow",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-home": {
      "id": "office-home",
      "surface": "office",
      "path": "/office",
      "title": "Dashboard",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-students": {
      "id": "office-students",
      "surface": "office",
      "path": "/office/students",
      "title": "Students",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-student": {
      "id": "office-student",
      "surface": "office",
      "path": "/office/students/[id]",
      "title": "Student",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Student",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "studentFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Applications",
          "record": "r",
          "include": "applications",
          "columns": [
            "reference",
            "academicYear",
            "semester",
            "state"
          ]
        },
        {
          "type": "related",
          "title": "Emergency contacts",
          "record": "r",
          "include": "emergencyContacts",
          "columns": [
            "name",
            "relationship",
            "phone"
          ]
        },
        {
          "type": "related",
          "title": "Vouchers",
          "record": "r",
          "include": "vouchers",
          "columns": [
            "reference",
            "amount",
            "state"
          ]
        },
        {
          "type": "related",
          "title": "Complaints",
          "record": "r",
          "include": "complaints",
          "columns": [
            "reference",
            "subject",
            "state"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "studentFlow"
        }
      ],
      "view": true
    },
    "office-student-edit": {
      "id": "office-student-edit",
      "surface": "office",
      "path": "/office/students/[id]/edit",
      "title": "Edit student",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Student",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "form",
          "entity": "Student",
          "mode": "edit",
          "record": "r",
          "fields": [
            "firstName",
            "lastName",
            "fatherName",
            "dateOfBirth",
            "gender",
            "phone",
            "department",
            "program",
            "semester",
            "sessionYear",
            "profilePhoto",
            "address",
            "studentId",
            "email"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-students"
          }
        }
      ],
      "view": true
    },
    "office-applications": {
      "id": "office-applications",
      "surface": "office",
      "path": "/office/applications",
      "title": "Applications",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-application": {
      "id": "office-application",
      "surface": "office",
      "path": "/office/applications/[id]",
      "title": "Application",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "TransportApplication",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "transportApplicationFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Vouchers",
          "record": "r",
          "include": "vouchers",
          "columns": [
            "reference",
            "amount",
            "state"
          ]
        },
        {
          "type": "related",
          "title": "Cards",
          "record": "r",
          "include": "cards",
          "columns": [
            "reference",
            "validUntil",
            "state"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "transportApplicationFlow"
        }
      ],
      "view": true
    },
    "office-card-issue": {
      "id": "office-card-issue",
      "surface": "office",
      "path": "/office/applications/[id]/issue",
      "title": "Issue bus card",
      "layout": "wide",
      "load": {
        "app": {
          "entity": "TransportApplication",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "office-vouchers": {
      "id": "office-vouchers",
      "surface": "office",
      "path": "/office/vouchers",
      "title": "Fee vouchers",
      "layout": "wide",
      "load": {
        "v": {
          "entity": "FeeVoucher",
          "by": {
            "id": "$query.voucher"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "office-voucher": {
      "id": "office-voucher",
      "surface": "office",
      "path": "/office/vouchers/[id]",
      "title": "Voucher",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "FeeVoucher",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "feeVoucherFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "feeVoucherFlow"
        }
      ],
      "view": true
    },
    "office-cards": {
      "id": "office-cards",
      "surface": "office",
      "path": "/office/cards",
      "title": "Bus cards",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-card": {
      "id": "office-card",
      "surface": "office",
      "path": "/office/cards/[id]",
      "title": "Bus card",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "BusCard",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "busCardFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "busCardFlow"
        }
      ],
      "view": true
    },
    "office-buses": {
      "id": "office-buses",
      "surface": "office",
      "path": "/office/buses",
      "title": "Buses",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-bus": {
      "id": "office-bus",
      "surface": "office",
      "path": "/office/buses/[id]",
      "title": "Bus",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Bus",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "busFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Driver assignments",
          "record": "r",
          "include": "driverAssignments",
          "columns": [
            "driver",
            "assignedAt",
            "removedAt"
          ]
        },
        {
          "type": "related",
          "title": "Route assignments",
          "record": "r",
          "include": "routeAssignments",
          "columns": [
            "route",
            "assignedAt",
            "removedAt"
          ]
        },
        {
          "type": "related",
          "title": "Maintenance",
          "record": "r",
          "include": "maintenance",
          "columns": [
            "reference",
            "title",
            "scheduledDate",
            "state"
          ]
        },
        {
          "type": "related",
          "title": "Cards",
          "record": "r",
          "include": "cards",
          "columns": [
            "reference",
            "student",
            "state"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "busFlow"
        }
      ],
      "view": true
    },
    "office-bus-form": {
      "id": "office-bus-form",
      "surface": "office",
      "path": "/office/buses/new",
      "title": "Add a bus",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "Bus",
          "mode": "create",
          "fields": [
            "busNumber",
            "registrationPlate",
            "make",
            "model",
            "year",
            "capacity",
            "insuranceExpiry",
            "lastServiceDate",
            "notes"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-buses"
          }
        }
      ],
      "view": true
    },
    "office-drivers": {
      "id": "office-drivers",
      "surface": "office",
      "path": "/office/drivers",
      "title": "Drivers",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-driver": {
      "id": "office-driver",
      "surface": "office",
      "path": "/office/drivers/[id]",
      "title": "Driver",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Driver",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Bus assignments",
          "record": "r",
          "include": "busAssignments",
          "columns": [
            "bus",
            "assignedAt",
            "removedAt"
          ]
        },
        {
          "type": "related",
          "title": "Trips",
          "record": "r",
          "include": "trips",
          "columns": [
            "reference",
            "route",
            "scheduledStart",
            "state"
          ]
        }
      ],
      "view": true
    },
    "office-driver-form": {
      "id": "office-driver-form",
      "surface": "office",
      "path": "/office/drivers/new",
      "title": "Add a driver",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "Driver",
          "mode": "create",
          "fields": [
            "firstName",
            "lastName",
            "email",
            "employeeId",
            "phone",
            "licenseNumber",
            "licenseExpiry",
            "experience",
            "profilePhoto",
            "isAvailable"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-drivers"
          }
        }
      ],
      "view": true
    },
    "office-routes": {
      "id": "office-routes",
      "surface": "office",
      "path": "/office/routes",
      "title": "Routes",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-route": {
      "id": "office-route",
      "surface": "office",
      "path": "/office/routes/[id]",
      "title": "Route",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Route",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "routeFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Stops",
          "record": "r",
          "include": "stops",
          "columns": [
            "stopName",
            "stopOrder",
            "landmark",
            "estimatedETA"
          ]
        },
        {
          "type": "related",
          "title": "Schedules",
          "record": "r",
          "include": "schedules",
          "columns": [
            "dayOfWeek",
            "departureTime",
            "arrivalTime",
            "isActive"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "routeFlow"
        }
      ],
      "view": true
    },
    "office-route-form": {
      "id": "office-route-form",
      "surface": "office",
      "path": "/office/routes/new",
      "title": "Add a route",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "Route",
          "mode": "create",
          "fields": [
            "routeCode",
            "name",
            "startPoint",
            "endPoint",
            "distanceKm",
            "estimatedTime",
            "fareAmount",
            "description"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-routes"
          }
        }
      ],
      "view": true
    },
    "office-route-stops": {
      "id": "office-route-stops",
      "surface": "office",
      "path": "/office/routes/stops",
      "title": "Bus stops",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Route",
          "by": {
            "routeCode": "$query.route"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "office-route-stop-form": {
      "id": "office-route-stop-form",
      "surface": "office",
      "path": "/office/routes/stops/new",
      "title": "Add a stop",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "RouteStop",
          "mode": "create",
          "fields": [
            "route",
            "stopName",
            "stopOrder",
            "landmark",
            "location",
            "estimatedETA"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-route-stops"
          }
        }
      ],
      "view": true
    },
    "office-schedules": {
      "id": "office-schedules",
      "surface": "office",
      "path": "/office/schedules",
      "title": "Timetable",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-schedule-form": {
      "id": "office-schedule-form",
      "surface": "office",
      "path": "/office/schedules/new",
      "title": "Add a schedule",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "RouteSchedule",
          "mode": "create",
          "fields": [
            "route",
            "dayOfWeek",
            "departureTime",
            "arrivalTime",
            "isActive"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-schedules"
          }
        }
      ],
      "view": true
    },
    "office-assignments": {
      "id": "office-assignments",
      "surface": "office",
      "path": "/office/assignments",
      "title": "Driver assignments",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-assignment-new": {
      "id": "office-assignment-new",
      "surface": "office",
      "path": "/office/assignments/new",
      "title": "Assign a driver",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "BusDriverAssignment",
          "mode": "create",
          "fields": [
            "bus",
            "driver",
            "assignedAt",
            "notes"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-assignments"
          }
        }
      ],
      "view": true
    },
    "office-route-assignments": {
      "id": "office-route-assignments",
      "surface": "office",
      "path": "/office/route-assignments",
      "title": "Route assignments",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-route-assignment-new": {
      "id": "office-route-assignment-new",
      "surface": "office",
      "path": "/office/route-assignments/new",
      "title": "Put a bus on a route",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "BusRouteAssignment",
          "mode": "create",
          "fields": [
            "bus",
            "route",
            "assignedAt"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-route-assignments"
          }
        }
      ],
      "view": true
    },
    "office-trips": {
      "id": "office-trips",
      "surface": "office",
      "path": "/office/trips",
      "title": "Trips",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-trip": {
      "id": "office-trip",
      "surface": "office",
      "path": "/office/trips/[id]",
      "title": "Trip",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Trip",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "tripFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Issues",
          "record": "r",
          "include": "issues",
          "columns": [
            "reference",
            "issueType",
            "state"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "tripFlow"
        }
      ],
      "view": true
    },
    "office-trip-form": {
      "id": "office-trip-form",
      "surface": "office",
      "path": "/office/trips/new",
      "title": "Schedule a trip",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "Trip",
          "mode": "create",
          "fields": [
            "bus",
            "route",
            "driver",
            "scheduledStart",
            "scheduledEnd",
            "delayMinutes",
            "notes"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-trips"
          }
        }
      ],
      "view": true
    },
    "office-trip-replay": {
      "id": "office-trip-replay",
      "surface": "office",
      "path": "/office/trips/[id]/replay",
      "title": "Trip replay",
      "layout": "wide",
      "load": {
        "trip": {
          "entity": "Trip",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "office-devices": {
      "id": "office-devices",
      "surface": "office",
      "path": "/office/devices",
      "title": "GPS devices",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-device-form": {
      "id": "office-device-form",
      "surface": "office",
      "path": "/office/devices/new",
      "title": "Add a GPS device",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "IoTDevice",
          "mode": "create",
          "fields": [
            "bus",
            "deviceUID",
            "simNumber",
            "simProvider",
            "firmwareVersion",
            "isSimulated",
            "installedAt"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-devices"
          }
        }
      ],
      "view": true
    },
    "office-fleet-map": {
      "id": "office-fleet-map",
      "surface": "office",
      "path": "/office/fleet-map",
      "title": "Live bus tracking",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-live-locations": {
      "id": "office-live-locations",
      "surface": "office",
      "path": "/office/live",
      "title": "Latest positions",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-gps-logs": {
      "id": "office-gps-logs",
      "surface": "office",
      "path": "/office/gps-logs",
      "title": "Location history",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-gps-log": {
      "id": "office-gps-log",
      "surface": "office",
      "path": "/office/gps-logs/[id]",
      "title": "GPS fix",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "GpsLog",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "record",
          "record": "r"
        }
      ],
      "view": true
    },
    "office-announcements": {
      "id": "office-announcements",
      "surface": "office",
      "path": "/office/announcements",
      "title": "Announcements",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-announcement-form": {
      "id": "office-announcement-form",
      "surface": "office",
      "path": "/office/announcements/new",
      "title": "New announcement",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "Announcement",
          "mode": "create",
          "fields": [
            "title",
            "body",
            "targetRole",
            "isActive",
            "publishedAt",
            "expiresAt"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-announcements"
          }
        }
      ],
      "view": true
    },
    "office-complaints": {
      "id": "office-complaints",
      "surface": "office",
      "path": "/office/complaints",
      "title": "Complaints",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-complaint": {
      "id": "office-complaint",
      "surface": "office",
      "path": "/office/complaints/[id]",
      "title": "Complaint",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Complaint",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "complaintFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "complaintFlow"
        }
      ],
      "view": true
    },
    "office-issues": {
      "id": "office-issues",
      "surface": "office",
      "path": "/office/issues",
      "title": "Bus issues",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-issue": {
      "id": "office-issue",
      "surface": "office",
      "path": "/office/issues/[id]",
      "title": "Bus issue {$page.issue.reference}",
      "layout": "wide",
      "load": {
        "issue": {
          "entity": "BusIssue",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "office-maintenance": {
      "id": "office-maintenance",
      "surface": "office",
      "path": "/office/maintenance",
      "title": "Maintenance",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-maintenance-job": {
      "id": "office-maintenance-job",
      "surface": "office",
      "path": "/office/maintenance/[id]",
      "title": "Maintenance job",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "MaintenanceLog",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "maintenanceLogFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "maintenanceLogFlow"
        }
      ],
      "view": true
    },
    "office-maintenance-form": {
      "id": "office-maintenance-form",
      "surface": "office",
      "path": "/office/maintenance/new",
      "title": "Schedule maintenance",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "MaintenanceLog",
          "mode": "create",
          "fields": [
            "bus",
            "title",
            "description",
            "scheduledDate",
            "cost",
            "serviceProvider",
            "notes"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "office-maintenance"
          }
        }
      ],
      "view": true
    },
    "office-reports": {
      "id": "office-reports",
      "surface": "office",
      "path": "/office/reports",
      "title": "Reports",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-people": {
      "id": "office-people",
      "surface": "office",
      "path": "/office/people",
      "title": "People and access",
      "layout": "wide",
      "roles": [
        "ADMIN",
        "TRANSPORT_HEAD"
      ],
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-notifications": {
      "id": "office-notifications",
      "surface": "office",
      "path": "/office/notifications",
      "title": "Notifications",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-settings": {
      "id": "office-settings",
      "surface": "office",
      "path": "/office/settings",
      "title": "Account settings",
      "layout": "narrow",
      "load": {},
      "blocks": [],
      "view": true
    },
    "head-performance": {
      "id": "head-performance",
      "surface": "office",
      "path": "/office/performance",
      "title": "Performance",
      "layout": "wide",
      "roles": [
        "TRANSPORT_HEAD"
      ],
      "load": {},
      "blocks": [],
      "view": true
    },
    "head-audit-log": {
      "id": "head-audit-log",
      "surface": "office",
      "path": "/office/audit",
      "title": "Audit log",
      "layout": "wide",
      "roles": [
        "TRANSPORT_HEAD"
      ],
      "load": {},
      "blocks": [],
      "view": true
    },
    "head-audit-entry": {
      "id": "head-audit-entry",
      "surface": "office",
      "path": "/office/audit/[id]",
      "title": "Audit entry",
      "layout": "wide",
      "roles": [
        "TRANSPORT_HEAD"
      ],
      "load": {
        "entry": {
          "entity": "AuditLog",
          "by": {
            "id": "$params.id"
          }
        }
      },
      "blocks": [],
      "view": true
    },
    "head-settings": {
      "id": "head-settings",
      "surface": "office",
      "path": "/office/system-settings",
      "title": "System settings",
      "layout": "wide",
      "roles": [
        "TRANSPORT_HEAD"
      ],
      "load": {},
      "blocks": [],
      "view": true
    },
    "head-setting-form": {
      "id": "head-setting-form",
      "surface": "office",
      "path": "/office/system-settings/new",
      "title": "Add a setting",
      "layout": "wide",
      "roles": [
        "TRANSPORT_HEAD"
      ],
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "SystemConfig",
          "mode": "create",
          "fields": [
            "key",
            "value",
            "description"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "head-settings"
          }
        }
      ],
      "view": true
    },
    "driver-home": {
      "id": "driver-home",
      "surface": "driver",
      "path": "/driver",
      "title": "Dashboard",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-trips": {
      "id": "driver-trips",
      "surface": "driver",
      "path": "/driver/trips",
      "title": "My trips",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-trip": {
      "id": "driver-trip",
      "surface": "driver",
      "path": "/driver/trips/[id]",
      "title": "Trip",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "Trip",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "tripFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "related",
          "title": "Issues",
          "record": "r",
          "include": "issues",
          "columns": [
            "reference",
            "issueType",
            "state"
          ]
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "tripFlow"
        }
      ],
      "view": true
    },
    "driver-location": {
      "id": "driver-location",
      "surface": "driver",
      "path": "/driver/location",
      "title": "Share my location",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-issues": {
      "id": "driver-issues",
      "surface": "driver",
      "path": "/driver/issues",
      "title": "My reports",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-issue-new": {
      "id": "driver-issue-new",
      "surface": "driver",
      "path": "/driver/issues/new",
      "title": "Report an issue",
      "layout": "wide",
      "load": {},
      "blocks": [
        {
          "type": "form",
          "entity": "BusIssue",
          "mode": "create",
          "fields": [
            "bus",
            "trip",
            "issueType",
            "description",
            "location",
            "driver"
          ],
          "layout": "columns",
          "onSuccess": {
            "page": "driver-issues"
          }
        }
      ],
      "view": true
    },
    "driver-issue": {
      "id": "driver-issue",
      "surface": "driver",
      "path": "/driver/issues/[id]",
      "title": "Issue",
      "layout": "wide",
      "load": {
        "r": {
          "entity": "BusIssue",
          "by": {
            "id": "$param.id"
          }
        }
      },
      "blocks": [
        {
          "type": "workflowActions",
          "record": "r",
          "workflow": "busIssueFlow"
        },
        {
          "type": "record",
          "record": "r"
        },
        {
          "type": "timeline",
          "title": "History",
          "record": "r",
          "workflow": "busIssueFlow"
        }
      ],
      "view": true
    },
    "driver-routes": {
      "id": "driver-routes",
      "surface": "driver",
      "path": "/driver/routes",
      "title": "Routes",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-announcements": {
      "id": "driver-announcements",
      "surface": "driver",
      "path": "/driver/announcements",
      "title": "Announcements",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-notifications": {
      "id": "driver-notifications",
      "surface": "driver",
      "path": "/driver/notifications",
      "title": "Notifications",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    },
    "driver-settings": {
      "id": "driver-settings",
      "surface": "driver",
      "path": "/driver/settings",
      "title": "Account settings",
      "layout": "narrow",
      "load": {},
      "blocks": [],
      "view": true
    },
    "office-phones": {
      "id": "office-phones",
      "surface": "office",
      "path": "/office/phones",
      "title": "Connect phones",
      "layout": "wide",
      "load": {},
      "blocks": [],
      "view": true
    }
  },
  "flows": {},
  "entities": {
    "Student": {
      "name": "Student",
      "label": "Student",
      "plural": "Students",
      "path": "students",
      "labelFields": [
        "firstName",
        "lastName"
      ],
      "fields": {
        "user": {
          "name": "user",
          "label": "User",
          "type": "relation",
          "optional": true,
          "target": "User",
          "fk": "userId"
        },
        "studentId": {
          "name": "studentId",
          "label": "Student ID",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "firstName": {
          "name": "firstName",
          "label": "First name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "lastName": {
          "name": "lastName",
          "label": "Last name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "email": {
          "name": "email",
          "label": "Email",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "email"
        },
        "fatherName": {
          "name": "fatherName",
          "label": "Father's name",
          "type": "string",
          "optional": true
        },
        "dateOfBirth": {
          "name": "dateOfBirth",
          "label": "Date of birth",
          "type": "date",
          "optional": true
        },
        "gender": {
          "name": "gender",
          "label": "Gender",
          "type": "enum",
          "optional": true,
          "values": [
            "MALE",
            "FEMALE",
            "OTHER"
          ]
        },
        "phone": {
          "name": "phone",
          "label": "Phone",
          "type": "string",
          "optional": true,
          "kind": "phone"
        },
        "cnic": {
          "name": "cnic",
          "label": "CNIC",
          "type": "string",
          "optional": true
        },
        "department": {
          "name": "department",
          "label": "Department",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "program": {
          "name": "program",
          "label": "Programme",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "semester": {
          "name": "semester",
          "label": "Semester",
          "type": "int",
          "optional": false,
          "notNull": true
        },
        "sessionYear": {
          "name": "sessionYear",
          "label": "Session",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "profilePhoto": {
          "name": "profilePhoto",
          "label": "Profile photo",
          "type": "file",
          "optional": true,
          "kind": "image"
        },
        "address": {
          "name": "address",
          "label": "Address",
          "type": "text",
          "optional": true
        },
        "approvedAt": {
          "name": "approvedAt",
          "label": "Approved on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "deactivatedAt": {
          "name": "deactivatedAt",
          "label": "Deactivated on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "studentId",
        "firstName",
        "lastName",
        "department",
        "program",
        "semester",
        "state"
      ],
      "form": [
        "firstName",
        "lastName",
        "fatherName",
        "dateOfBirth",
        "gender",
        "phone",
        "department",
        "program",
        "semester",
        "sessionYear",
        "profilePhoto",
        "address",
        "studentId",
        "email"
      ],
      "search": true,
      "workflow": "studentFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "user",
        "studentId",
        "firstName",
        "lastName",
        "email",
        "fatherName",
        "dateOfBirth",
        "gender",
        "phone",
        "cnic",
        "department",
        "program",
        "semester",
        "sessionYear",
        "profilePhoto",
        "approvedAt",
        "deactivatedAt"
      ],
      "facets": {
        "enums": [
          "gender"
        ],
        "booleans": [],
        "fks": [
          "userId"
        ]
      },
      "attachments": {
        "accept": [
          "image",
          "pdf"
        ],
        "maxMb": 20,
        "max": 20
      }
    },
    "EmergencyContact": {
      "name": "EmergencyContact",
      "label": "Emergency contact",
      "plural": "Emergency contacts",
      "path": "emergency-contacts",
      "labelFields": [
        "name"
      ],
      "fields": {
        "student": {
          "name": "student",
          "label": "Student",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Student",
          "fk": "studentId"
        },
        "name": {
          "name": "name",
          "label": "Name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "relationship": {
          "name": "relationship",
          "label": "Relationship",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "phone": {
          "name": "phone",
          "label": "Phone",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "phone"
        },
        "altPhone": {
          "name": "altPhone",
          "label": "Other phone",
          "type": "string",
          "optional": true,
          "kind": "phone"
        },
        "isActive": {
          "name": "isActive",
          "label": "In use",
          "type": "boolean",
          "optional": true,
          "notNull": true
        }
      },
      "list": [
        "name",
        "relationship",
        "phone",
        "isActive"
      ],
      "form": [
        "name",
        "relationship",
        "phone",
        "altPhone",
        "isActive"
      ],
      "search": true,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "STUDENT",
          "ADMIN"
        ],
        "update": [
          "STUDENT",
          "ADMIN"
        ],
        "delete": [
          "STUDENT",
          "ADMIN"
        ]
      },
      "owner": {
        "STUDENT": "student"
      },
      "sortable": [
        "createdAt",
        "updatedAt",
        "student",
        "name",
        "relationship",
        "phone",
        "altPhone",
        "isActive"
      ],
      "facets": {
        "enums": [],
        "booleans": [
          "isActive"
        ],
        "fks": [
          "studentId"
        ]
      }
    },
    "TransportApplication": {
      "name": "TransportApplication",
      "label": "Application",
      "plural": "Applications",
      "path": "transport-applications",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "student": {
          "name": "student",
          "label": "Student",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Student",
          "fk": "studentId"
        },
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "academicYear": {
          "name": "academicYear",
          "label": "Academic year",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "semester": {
          "name": "semester",
          "label": "Semester",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "pickupStop": {
          "name": "pickupStop",
          "label": "Pickup stop",
          "type": "relation",
          "optional": true,
          "target": "RouteStop",
          "fk": "pickupStopId"
        },
        "dropoffStop": {
          "name": "dropoffStop",
          "label": "Drop-off stop",
          "type": "relation",
          "optional": true,
          "target": "RouteStop",
          "fk": "dropoffStopId"
        },
        "remarks": {
          "name": "remarks",
          "label": "Remarks",
          "type": "text",
          "optional": true
        },
        "adminRemarks": {
          "name": "adminRemarks",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        },
        "underReviewAt": {
          "name": "underReviewAt",
          "label": "Review started",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "approvedAt": {
          "name": "approvedAt",
          "label": "Approved on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "rejectedAt": {
          "name": "rejectedAt",
          "label": "Rejected on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "cancelledAt": {
          "name": "cancelledAt",
          "label": "Cancelled on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "student",
        "route",
        "academicYear",
        "semester",
        "state"
      ],
      "form": [
        "route",
        "academicYear",
        "semester",
        "pickupStop",
        "dropoffStop",
        "remarks"
      ],
      "search": true,
      "workflow": "transportApplicationFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "STUDENT",
          "ADMIN"
        ],
        "update": [
          "STUDENT",
          "ADMIN"
        ],
        "delete": [
          "ADMIN"
        ]
      },
      "owner": {
        "STUDENT": "student"
      },
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "student",
        "route",
        "academicYear",
        "semester",
        "pickupStop",
        "dropoffStop",
        "underReviewAt",
        "approvedAt",
        "rejectedAt",
        "cancelledAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "studentId",
          "routeId",
          "pickupStopId",
          "dropoffStopId"
        ]
      }
    },
    "FeeVoucher": {
      "name": "FeeVoucher",
      "label": "Fee voucher",
      "plural": "Fee vouchers",
      "path": "fee-vouchers",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "application": {
          "name": "application",
          "label": "Application",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "TransportApplication",
          "fk": "applicationId"
        },
        "student": {
          "name": "student",
          "label": "Student",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Student",
          "fk": "studentId"
        },
        "file": {
          "name": "file",
          "label": "File",
          "type": "file",
          "optional": true
        },
        "amount": {
          "name": "amount",
          "label": "Amount",
          "type": "money",
          "optional": true,
          "system": true
        },
        "bankName": {
          "name": "bankName",
          "label": "Bank name",
          "type": "string",
          "optional": true
        },
        "transactionRef": {
          "name": "transactionRef",
          "label": "Transaction reference",
          "type": "string",
          "optional": true
        },
        "paidDate": {
          "name": "paidDate",
          "label": "Paid on",
          "type": "date",
          "optional": true
        },
        "rejectionReason": {
          "name": "rejectionReason",
          "label": "Rejection reason",
          "type": "text",
          "optional": true,
          "system": true
        },
        "underReviewAt": {
          "name": "underReviewAt",
          "label": "Review started",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "verifiedAt": {
          "name": "verifiedAt",
          "label": "Verified on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "rejectedAt": {
          "name": "rejectedAt",
          "label": "Rejected on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "student",
        "amount",
        "bankName",
        "paidDate",
        "state"
      ],
      "form": [
        "application",
        "file",
        "bankName",
        "transactionRef",
        "paidDate"
      ],
      "search": true,
      "workflow": "feeVoucherFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "STUDENT",
          "ADMIN"
        ],
        "update": [
          "STUDENT",
          "ADMIN"
        ],
        "delete": [
          "ADMIN"
        ]
      },
      "owner": {
        "STUDENT": "student"
      },
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "application",
        "student",
        "file",
        "amount",
        "bankName",
        "transactionRef",
        "paidDate",
        "underReviewAt",
        "verifiedAt",
        "rejectedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "applicationId",
          "studentId"
        ]
      },
      "attachments": {
        "accept": [
          "image",
          "pdf"
        ],
        "maxMb": 20,
        "max": 20
      }
    },
    "Route": {
      "name": "Route",
      "label": "Route",
      "plural": "Routes",
      "path": "routes",
      "labelFields": [
        "name"
      ],
      "fields": {
        "routeCode": {
          "name": "routeCode",
          "label": "Route code",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "name": {
          "name": "name",
          "label": "Name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "startPoint": {
          "name": "startPoint",
          "label": "Start point",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "endPoint": {
          "name": "endPoint",
          "label": "End point",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "distanceKm": {
          "name": "distanceKm",
          "label": "Distance (km)",
          "type": "decimal",
          "optional": true,
          "scale": 2
        },
        "estimatedTime": {
          "name": "estimatedTime",
          "label": "Journey time (minutes)",
          "type": "int",
          "optional": true
        },
        "fareAmount": {
          "name": "fareAmount",
          "label": "Fare per semester",
          "type": "money",
          "optional": false,
          "notNull": true
        },
        "description": {
          "name": "description",
          "label": "Description",
          "type": "text",
          "optional": true
        },
        "suspendedAt": {
          "name": "suspendedAt",
          "label": "Suspended at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "temporarilyClosedAt": {
          "name": "temporarilyClosedAt",
          "label": "Temporarily closed at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "activeAt": {
          "name": "activeAt",
          "label": "Active at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "retiredAt": {
          "name": "retiredAt",
          "label": "Retired at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "routeCode",
        "name",
        "startPoint",
        "endPoint",
        "estimatedTime",
        "fareAmount",
        "state"
      ],
      "form": [
        "routeCode",
        "name",
        "startPoint",
        "endPoint",
        "distanceKm",
        "estimatedTime",
        "fareAmount",
        "description"
      ],
      "search": true,
      "workflow": "routeFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "routeCode",
        "name",
        "startPoint",
        "endPoint",
        "distanceKm",
        "estimatedTime",
        "fareAmount",
        "suspendedAt",
        "temporarilyClosedAt",
        "activeAt",
        "retiredAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": []
      }
    },
    "RouteStop": {
      "name": "RouteStop",
      "label": "Stop",
      "plural": "Stops",
      "path": "route-stops",
      "labelFields": [
        "stopName"
      ],
      "fields": {
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "stopName": {
          "name": "stopName",
          "label": "Stop name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "stopOrder": {
          "name": "stopOrder",
          "label": "Order on the route",
          "type": "int",
          "optional": false,
          "notNull": true
        },
        "landmark": {
          "name": "landmark",
          "label": "Landmark",
          "type": "string",
          "optional": true
        },
        "location": {
          "name": "location",
          "label": "Location",
          "type": "geo",
          "optional": true
        },
        "estimatedETA": {
          "name": "estimatedETA",
          "label": "Minutes from the start",
          "type": "int",
          "optional": true
        }
      },
      "list": [
        "route",
        "stopOrder",
        "stopName",
        "landmark"
      ],
      "form": [
        "route",
        "stopName",
        "stopOrder",
        "landmark",
        "location",
        "estimatedETA"
      ],
      "search": true,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "route",
        "stopName",
        "stopOrder",
        "landmark",
        "location",
        "estimatedETA"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "routeId"
        ]
      }
    },
    "RouteSchedule": {
      "name": "RouteSchedule",
      "label": "Schedule",
      "plural": "Schedules",
      "path": "route-schedules",
      "labelFields": [
        "id"
      ],
      "fields": {
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "dayOfWeek": {
          "name": "dayOfWeek",
          "label": "Day",
          "type": "enum",
          "optional": false,
          "notNull": true,
          "values": [
            "MONDAY",
            "TUESDAY",
            "WEDNESDAY",
            "THURSDAY",
            "FRIDAY",
            "SATURDAY",
            "SUNDAY"
          ]
        },
        "departureTime": {
          "name": "departureTime",
          "label": "Departs at",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "time"
        },
        "arrivalTime": {
          "name": "arrivalTime",
          "label": "Arrives at",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "time"
        },
        "isActive": {
          "name": "isActive",
          "label": "In use",
          "type": "boolean",
          "optional": true,
          "notNull": true
        }
      },
      "list": [
        "route",
        "dayOfWeek",
        "departureTime",
        "arrivalTime",
        "isActive"
      ],
      "form": [
        "route",
        "dayOfWeek",
        "departureTime",
        "arrivalTime",
        "isActive"
      ],
      "search": false,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "route",
        "dayOfWeek",
        "departureTime",
        "arrivalTime",
        "isActive"
      ],
      "facets": {
        "enums": [
          "dayOfWeek"
        ],
        "booleans": [
          "isActive"
        ],
        "fks": [
          "routeId"
        ]
      }
    },
    "Bus": {
      "name": "Bus",
      "label": "Bus",
      "plural": "Buses",
      "path": "buses",
      "labelFields": [
        "busNumber"
      ],
      "fields": {
        "busNumber": {
          "name": "busNumber",
          "label": "Bus number",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "registrationPlate": {
          "name": "registrationPlate",
          "label": "Registration plate",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "make": {
          "name": "make",
          "label": "Make",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "model": {
          "name": "model",
          "label": "Model",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "year": {
          "name": "year",
          "label": "Year",
          "type": "int",
          "optional": false,
          "notNull": true
        },
        "capacity": {
          "name": "capacity",
          "label": "Total seats",
          "type": "int",
          "optional": false,
          "notNull": true
        },
        "seatsUsed": {
          "name": "seatsUsed",
          "label": "Seats in use",
          "type": "int",
          "optional": true,
          "notNull": true,
          "system": true
        },
        "insuranceExpiry": {
          "name": "insuranceExpiry",
          "label": "Insurance expires",
          "type": "date",
          "optional": true
        },
        "lastServiceDate": {
          "name": "lastServiceDate",
          "label": "Last service",
          "type": "date",
          "optional": true
        },
        "notes": {
          "name": "notes",
          "label": "Notes",
          "type": "text",
          "optional": true
        },
        "underMaintenanceAt": {
          "name": "underMaintenanceAt",
          "label": "Under maintenance at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "activeAt": {
          "name": "activeAt",
          "label": "Active at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "inactiveAt": {
          "name": "inactiveAt",
          "label": "Inactive at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "retiredAt": {
          "name": "retiredAt",
          "label": "Retired at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "lastTripAt": {
          "name": "lastTripAt",
          "label": "Last trip",
          "type": "datetime",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "busNumber",
        "registrationPlate",
        "make",
        "capacity",
        "seatsUsed",
        "insuranceExpiry",
        "lastServiceDate",
        "state"
      ],
      "form": [
        "busNumber",
        "registrationPlate",
        "make",
        "model",
        "year",
        "capacity",
        "insuranceExpiry",
        "lastServiceDate",
        "notes"
      ],
      "search": true,
      "workflow": "busFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "busNumber",
        "registrationPlate",
        "make",
        "model",
        "year",
        "capacity",
        "seatsUsed",
        "insuranceExpiry",
        "lastServiceDate",
        "underMaintenanceAt",
        "activeAt",
        "inactiveAt",
        "retiredAt",
        "lastTripAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": []
      }
    },
    "Driver": {
      "name": "Driver",
      "label": "Driver",
      "plural": "Drivers",
      "path": "drivers",
      "labelFields": [
        "firstName",
        "lastName"
      ],
      "fields": {
        "firstName": {
          "name": "firstName",
          "label": "First name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "lastName": {
          "name": "lastName",
          "label": "Last name",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "email": {
          "name": "email",
          "label": "Email",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "email"
        },
        "employeeId": {
          "name": "employeeId",
          "label": "Employee ID",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "phone": {
          "name": "phone",
          "label": "Phone",
          "type": "string",
          "optional": false,
          "notNull": true,
          "kind": "phone"
        },
        "licenseNumber": {
          "name": "licenseNumber",
          "label": "Licence number",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "licenseExpiry": {
          "name": "licenseExpiry",
          "label": "Licence expires",
          "type": "date",
          "optional": false,
          "notNull": true
        },
        "experience": {
          "name": "experience",
          "label": "Experience (years)",
          "type": "int",
          "optional": true
        },
        "profilePhoto": {
          "name": "profilePhoto",
          "label": "Profile photo",
          "type": "file",
          "optional": true,
          "kind": "image"
        },
        "isAvailable": {
          "name": "isAvailable",
          "label": "Available",
          "type": "boolean",
          "optional": true,
          "notNull": true
        }
      },
      "list": [
        "employeeId",
        "firstName",
        "lastName",
        "phone",
        "licenseExpiry",
        "isAvailable"
      ],
      "form": [
        "firstName",
        "lastName",
        "email",
        "employeeId",
        "phone",
        "licenseNumber",
        "licenseExpiry",
        "experience",
        "profilePhoto",
        "isAvailable"
      ],
      "search": true,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "firstName",
        "lastName",
        "email",
        "employeeId",
        "phone",
        "licenseNumber",
        "licenseExpiry",
        "experience",
        "profilePhoto",
        "isAvailable"
      ],
      "facets": {
        "enums": [],
        "booleans": [
          "isAvailable"
        ],
        "fks": []
      }
    },
    "BusDriverAssignment": {
      "name": "BusDriverAssignment",
      "label": "Driver assignment",
      "plural": "Driver assignments",
      "path": "bus-driver-assignments",
      "labelFields": [
        "id"
      ],
      "fields": {
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "driver": {
          "name": "driver",
          "label": "Driver",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Driver",
          "fk": "driverId"
        },
        "assignedAt": {
          "name": "assignedAt",
          "label": "From",
          "type": "datetime",
          "optional": true,
          "notNull": true
        },
        "removedAt": {
          "name": "removedAt",
          "label": "Until",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "notes": {
          "name": "notes",
          "label": "Notes",
          "type": "text",
          "optional": true
        }
      },
      "list": [
        "bus",
        "driver",
        "assignedAt",
        "removedAt"
      ],
      "form": [
        "bus",
        "driver",
        "assignedAt",
        "notes"
      ],
      "search": false,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "bus",
        "driver",
        "assignedAt",
        "removedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "busId",
          "driverId"
        ]
      }
    },
    "BusRouteAssignment": {
      "name": "BusRouteAssignment",
      "label": "Route assignment",
      "plural": "Route assignments",
      "path": "bus-route-assignments",
      "labelFields": [
        "id"
      ],
      "fields": {
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "assignedAt": {
          "name": "assignedAt",
          "label": "From",
          "type": "datetime",
          "optional": true,
          "notNull": true
        },
        "removedAt": {
          "name": "removedAt",
          "label": "Until",
          "type": "datetime",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "bus",
        "route",
        "assignedAt",
        "removedAt"
      ],
      "form": [
        "bus",
        "route",
        "assignedAt"
      ],
      "search": false,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "bus",
        "route",
        "assignedAt",
        "removedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "busId",
          "routeId"
        ]
      }
    },
    "MaintenanceLog": {
      "name": "MaintenanceLog",
      "label": "Maintenance job",
      "plural": "Maintenance",
      "path": "maintenance-logs",
      "labelFields": [
        "title"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "title": {
          "name": "title",
          "label": "Title",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "description": {
          "name": "description",
          "label": "Description",
          "type": "text",
          "optional": false,
          "notNull": true
        },
        "scheduledDate": {
          "name": "scheduledDate",
          "label": "Date",
          "type": "date",
          "optional": false,
          "notNull": true
        },
        "completedDate": {
          "name": "completedDate",
          "label": "Completed on",
          "type": "date",
          "optional": true,
          "system": true
        },
        "cost": {
          "name": "cost",
          "label": "Cost",
          "type": "money",
          "optional": true
        },
        "serviceProvider": {
          "name": "serviceProvider",
          "label": "Workshop",
          "type": "string",
          "optional": true
        },
        "notes": {
          "name": "notes",
          "label": "Notes",
          "type": "text",
          "optional": true
        },
        "inProgressAt": {
          "name": "inProgressAt",
          "label": "In progress at",
          "type": "datetime",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "bus",
        "title",
        "scheduledDate",
        "cost",
        "state"
      ],
      "form": [
        "bus",
        "title",
        "description",
        "scheduledDate",
        "cost",
        "serviceProvider",
        "notes"
      ],
      "search": true,
      "workflow": "maintenanceLogFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "bus",
        "title",
        "scheduledDate",
        "completedDate",
        "cost",
        "serviceProvider",
        "inProgressAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "busId"
        ]
      }
    },
    "BusCard": {
      "name": "BusCard",
      "label": "Bus card",
      "plural": "Bus cards",
      "path": "bus-cards",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "application": {
          "name": "application",
          "label": "Application",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "TransportApplication",
          "fk": "applicationId"
        },
        "student": {
          "name": "student",
          "label": "Student",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Student",
          "fk": "studentId"
        },
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "qrCode": {
          "name": "qrCode",
          "label": "QR code",
          "type": "string",
          "optional": true,
          "system": true
        },
        "validFrom": {
          "name": "validFrom",
          "label": "Valid from",
          "type": "date",
          "optional": true,
          "notNull": true
        },
        "validUntil": {
          "name": "validUntil",
          "label": "Valid until",
          "type": "date",
          "optional": false,
          "notNull": true
        },
        "suspensionReason": {
          "name": "suspensionReason",
          "label": "Suspension reason",
          "type": "text",
          "optional": true,
          "system": true
        },
        "revocationReason": {
          "name": "revocationReason",
          "label": "Revocation reason",
          "type": "text",
          "optional": true,
          "system": true
        },
        "suspendedAt": {
          "name": "suspendedAt",
          "label": "Suspended at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "activeAt": {
          "name": "activeAt",
          "label": "Active at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "revokedAt": {
          "name": "revokedAt",
          "label": "Revoked at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "expiredAt": {
          "name": "expiredAt",
          "label": "Expired at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "student",
        "bus",
        "route",
        "validUntil",
        "state"
      ],
      "form": [
        "application",
        "student",
        "bus",
        "route",
        "validFrom",
        "validUntil"
      ],
      "search": true,
      "workflow": "busCardFlow",
      "access": {
        "list": [
          "STUDENT",
          "ADMIN",
          "TRANSPORT_HEAD"
        ],
        "detail": [
          "STUDENT",
          "ADMIN",
          "TRANSPORT_HEAD"
        ],
        "create": [
          "ADMIN"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD"
        ]
      },
      "owner": {
        "STUDENT": "student"
      },
      "publicKey": "qrCode",
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "application",
        "student",
        "bus",
        "route",
        "qrCode",
        "validFrom",
        "validUntil",
        "suspendedAt",
        "activeAt",
        "revokedAt",
        "expiredAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "applicationId",
          "studentId",
          "busId",
          "routeId"
        ]
      }
    },
    "IoTDevice": {
      "name": "IoTDevice",
      "label": "GPS device",
      "plural": "GPS devices",
      "path": "io-tdevices",
      "labelFields": [
        "deviceUID"
      ],
      "fields": {
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "deviceUID": {
          "name": "deviceUID",
          "label": "Device ID",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "simNumber": {
          "name": "simNumber",
          "label": "SIM number",
          "type": "string",
          "optional": true
        },
        "simProvider": {
          "name": "simProvider",
          "label": "SIM network",
          "type": "string",
          "optional": true
        },
        "firmwareVersion": {
          "name": "firmwareVersion",
          "label": "Firmware version",
          "type": "string",
          "optional": true
        },
        "isSimulated": {
          "name": "isSimulated",
          "label": "Simulated GPS",
          "type": "boolean",
          "optional": true,
          "notNull": true
        },
        "isOnline": {
          "name": "isOnline",
          "label": "GPS connected",
          "type": "boolean",
          "optional": true,
          "notNull": true,
          "system": true
        },
        "lastPingAt": {
          "name": "lastPingAt",
          "label": "Last message",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "installedAt": {
          "name": "installedAt",
          "label": "Installed on",
          "type": "datetime",
          "optional": true,
          "notNull": true
        }
      },
      "list": [
        "deviceUID",
        "bus",
        "isSimulated",
        "isOnline",
        "lastPingAt"
      ],
      "form": [
        "bus",
        "deviceUID",
        "simNumber",
        "simProvider",
        "firmwareVersion",
        "isSimulated",
        "installedAt"
      ],
      "search": true,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "bus",
        "deviceUID",
        "simNumber",
        "simProvider",
        "firmwareVersion",
        "isSimulated",
        "isOnline",
        "lastPingAt",
        "installedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [
          "isSimulated",
          "isOnline"
        ],
        "fks": [
          "busId"
        ]
      }
    },
    "LiveBusLocation": {
      "name": "LiveBusLocation",
      "label": "Live location",
      "plural": "Live locations",
      "path": "live-bus-locations",
      "labelFields": [
        "id"
      ],
      "fields": {
        "device": {
          "name": "device",
          "label": "Device",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "IoTDevice",
          "fk": "deviceId"
        },
        "position": {
          "name": "position",
          "label": "Position",
          "type": "geo",
          "optional": true,
          "system": true
        },
        "speed": {
          "name": "speed",
          "label": "Speed (km/h)",
          "type": "decimal",
          "optional": true,
          "scale": 2,
          "system": true
        },
        "accuracy": {
          "name": "accuracy",
          "label": "Accuracy (metres)",
          "type": "decimal",
          "optional": true,
          "scale": 2,
          "system": true
        },
        "recordedAt": {
          "name": "recordedAt",
          "label": "Recorded",
          "type": "datetime",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "device",
        "speed",
        "accuracy",
        "recordedAt"
      ],
      "form": [
        "device"
      ],
      "search": false,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [],
        "update": [],
        "delete": []
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "device",
        "position",
        "speed",
        "accuracy",
        "recordedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "deviceId"
        ]
      }
    },
    "GpsLog": {
      "name": "GpsLog",
      "label": "GPS fix",
      "plural": "GPS history",
      "path": "gps-logs",
      "labelFields": [
        "id"
      ],
      "fields": {
        "device": {
          "name": "device",
          "label": "Device",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "IoTDevice",
          "fk": "deviceId"
        },
        "trip": {
          "name": "trip",
          "label": "Trip",
          "type": "relation",
          "optional": true,
          "target": "Trip",
          "fk": "tripId"
        },
        "position": {
          "name": "position",
          "label": "Position",
          "type": "geo",
          "optional": true,
          "system": true
        },
        "speed": {
          "name": "speed",
          "label": "Speed (km/h)",
          "type": "decimal",
          "optional": true,
          "scale": 2,
          "system": true
        },
        "recordedAt": {
          "name": "recordedAt",
          "label": "Recorded",
          "type": "datetime",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "device",
        "trip",
        "speed",
        "recordedAt"
      ],
      "form": [
        "device",
        "trip"
      ],
      "search": false,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD"
        ],
        "create": [],
        "update": [],
        "delete": []
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "device",
        "trip",
        "position",
        "speed",
        "recordedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "deviceId",
          "tripId"
        ]
      }
    },
    "Trip": {
      "name": "Trip",
      "label": "Trip",
      "plural": "Trips",
      "path": "trips",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "route": {
          "name": "route",
          "label": "Route",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Route",
          "fk": "routeId"
        },
        "driver": {
          "name": "driver",
          "label": "Driver",
          "type": "relation",
          "optional": true,
          "target": "Driver",
          "fk": "driverId"
        },
        "scheduledStart": {
          "name": "scheduledStart",
          "label": "Departs",
          "type": "datetime",
          "optional": false,
          "notNull": true
        },
        "scheduledEnd": {
          "name": "scheduledEnd",
          "label": "Arrives",
          "type": "datetime",
          "optional": true
        },
        "actualStart": {
          "name": "actualStart",
          "label": "Started",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "actualEnd": {
          "name": "actualEnd",
          "label": "Ended",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "delayMinutes": {
          "name": "delayMinutes",
          "label": "Late by (minutes)",
          "type": "int",
          "optional": true
        },
        "cancelReason": {
          "name": "cancelReason",
          "label": "Reason for cancelling",
          "type": "text",
          "optional": true,
          "system": true
        },
        "notes": {
          "name": "notes",
          "label": "Notes",
          "type": "text",
          "optional": true
        },
        "delayedAt": {
          "name": "delayedAt",
          "label": "Delayed at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "cancelledAt": {
          "name": "cancelledAt",
          "label": "Cancelled on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "bus",
        "route",
        "driver",
        "scheduledStart",
        "delayMinutes",
        "state"
      ],
      "form": [
        "bus",
        "route",
        "driver",
        "scheduledStart",
        "scheduledEnd",
        "delayMinutes",
        "notes"
      ],
      "search": true,
      "dateField": "scheduledStart",
      "workflow": "tripFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "bus",
        "route",
        "driver",
        "scheduledStart",
        "scheduledEnd",
        "actualStart",
        "actualEnd",
        "delayMinutes",
        "delayedAt",
        "cancelledAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "busId",
          "routeId",
          "driverId"
        ]
      }
    },
    "BusIssue": {
      "name": "BusIssue",
      "label": "Bus issue",
      "plural": "Bus issues",
      "path": "bus-issues",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "bus": {
          "name": "bus",
          "label": "Bus",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Bus",
          "fk": "busId"
        },
        "trip": {
          "name": "trip",
          "label": "Trip",
          "type": "relation",
          "optional": true,
          "target": "Trip",
          "fk": "tripId"
        },
        "driver": {
          "name": "driver",
          "label": "Driver",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Driver",
          "fk": "driverId"
        },
        "issueType": {
          "name": "issueType",
          "label": "Type of issue",
          "type": "enum",
          "optional": false,
          "notNull": true,
          "values": [
            "BREAKDOWN",
            "ACCIDENT",
            "DELAY",
            "ROUTE_DEVIATION",
            "DRIVER_ABSENT",
            "OTHER"
          ]
        },
        "description": {
          "name": "description",
          "label": "Description",
          "type": "text",
          "optional": false,
          "notNull": true
        },
        "location": {
          "name": "location",
          "label": "Location",
          "type": "geo",
          "optional": true
        },
        "resolutionNote": {
          "name": "resolutionNote",
          "label": "Resolution note",
          "type": "text",
          "optional": true,
          "system": true
        },
        "inProgressAt": {
          "name": "inProgressAt",
          "label": "In progress at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "resolvedAt": {
          "name": "resolvedAt",
          "label": "Resolved on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "closedAt": {
          "name": "closedAt",
          "label": "Closed on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "bus",
        "issueType",
        "driver",
        "state"
      ],
      "form": [
        "bus",
        "trip",
        "issueType",
        "description",
        "location",
        "driver"
      ],
      "search": true,
      "workflow": "busIssueFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "bus",
        "trip",
        "driver",
        "issueType",
        "location",
        "inProgressAt",
        "resolvedAt",
        "closedAt"
      ],
      "facets": {
        "enums": [
          "issueType"
        ],
        "booleans": [],
        "fks": [
          "busId",
          "tripId",
          "driverId"
        ]
      }
    },
    "Complaint": {
      "name": "Complaint",
      "label": "Complaint",
      "plural": "Complaints",
      "path": "complaints",
      "labelFields": [
        "reference"
      ],
      "fields": {
        "reference": {
          "name": "reference",
          "label": "Reference",
          "type": "string",
          "optional": false,
          "notNull": true,
          "system": true
        },
        "student": {
          "name": "student",
          "label": "Student",
          "type": "relation",
          "optional": false,
          "notNull": true,
          "target": "Student",
          "fk": "studentId"
        },
        "subject": {
          "name": "subject",
          "label": "Subject",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "description": {
          "name": "description",
          "label": "Description",
          "type": "text",
          "optional": false,
          "notNull": true
        },
        "attachment": {
          "name": "attachment",
          "label": "Attachment",
          "type": "file",
          "optional": true
        },
        "resolutionNote": {
          "name": "resolutionNote",
          "label": "Resolution note",
          "type": "text",
          "optional": true,
          "system": true
        },
        "inProgressAt": {
          "name": "inProgressAt",
          "label": "In progress at",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "resolvedAt": {
          "name": "resolvedAt",
          "label": "Resolved on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "closedAt": {
          "name": "closedAt",
          "label": "Closed on",
          "type": "datetime",
          "optional": true,
          "system": true
        },
        "stateNote": {
          "name": "stateNote",
          "label": "Office remarks",
          "type": "text",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "reference",
        "student",
        "subject",
        "state"
      ],
      "form": [
        "subject",
        "description",
        "attachment"
      ],
      "search": true,
      "workflow": "complaintFlow",
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER",
          "STUDENT"
        ],
        "create": [
          "STUDENT",
          "ADMIN"
        ],
        "update": [
          "STUDENT",
          "ADMIN"
        ],
        "delete": [
          "ADMIN"
        ]
      },
      "owner": {
        "STUDENT": "student"
      },
      "sortable": [
        "createdAt",
        "updatedAt",
        "state",
        "reference",
        "student",
        "subject",
        "attachment",
        "inProgressAt",
        "resolvedAt",
        "closedAt"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": [
          "studentId"
        ]
      },
      "attachments": {
        "accept": [
          "image",
          "pdf"
        ],
        "maxMb": 20,
        "max": 20
      }
    },
    "Announcement": {
      "name": "Announcement",
      "label": "Announcement",
      "plural": "Announcements",
      "path": "announcements",
      "labelFields": [
        "title"
      ],
      "fields": {
        "title": {
          "name": "title",
          "label": "Title",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "body": {
          "name": "body",
          "label": "Message",
          "type": "text",
          "optional": false,
          "notNull": true
        },
        "targetRole": {
          "name": "targetRole",
          "label": "Shown to",
          "type": "enum",
          "optional": true,
          "values": [
            "STUDENT",
            "DRIVER",
            "ADMIN"
          ]
        },
        "isActive": {
          "name": "isActive",
          "label": "Visible",
          "type": "boolean",
          "optional": true,
          "notNull": true
        },
        "publishedAt": {
          "name": "publishedAt",
          "label": "Published on",
          "type": "datetime",
          "optional": true,
          "notNull": true
        },
        "expiresAt": {
          "name": "expiresAt",
          "label": "Ends on",
          "type": "datetime",
          "optional": true
        }
      },
      "list": [
        "title",
        "targetRole",
        "isActive",
        "publishedAt",
        "expiresAt"
      ],
      "form": [
        "title",
        "body",
        "targetRole",
        "isActive",
        "publishedAt",
        "expiresAt"
      ],
      "search": true,
      "access": {
        "list": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "detail": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "create": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "update": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ],
        "delete": [
          "ADMIN",
          "TRANSPORT_HEAD",
          "DRIVER"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "title",
        "targetRole",
        "isActive",
        "publishedAt",
        "expiresAt"
      ],
      "facets": {
        "enums": [
          "targetRole"
        ],
        "booleans": [
          "isActive"
        ],
        "fks": []
      }
    },
    "SystemConfig": {
      "name": "SystemConfig",
      "label": "Setting",
      "plural": "System settings",
      "path": "system-configs",
      "labelFields": [
        "key"
      ],
      "fields": {
        "key": {
          "name": "key",
          "label": "Setting",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "value": {
          "name": "value",
          "label": "Value",
          "type": "string",
          "optional": false,
          "notNull": true
        },
        "description": {
          "name": "description",
          "label": "Description",
          "type": "string",
          "optional": true
        }
      },
      "list": [
        "key",
        "value",
        "description"
      ],
      "form": [
        "key",
        "value",
        "description"
      ],
      "search": true,
      "access": {
        "list": [
          "TRANSPORT_HEAD"
        ],
        "detail": [
          "TRANSPORT_HEAD"
        ],
        "create": [
          "TRANSPORT_HEAD"
        ],
        "update": [
          "TRANSPORT_HEAD"
        ],
        "delete": [
          "TRANSPORT_HEAD"
        ]
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "key",
        "value",
        "description"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": []
      }
    },
    "AuditLog": {
      "name": "AuditLog",
      "label": "Audit entry",
      "plural": "Audit log",
      "path": "audit-logs",
      "labelFields": [
        "actor"
      ],
      "fields": {
        "actor": {
          "name": "actor",
          "label": "Person",
          "type": "string",
          "optional": true,
          "system": true
        },
        "action": {
          "name": "action",
          "label": "Action",
          "type": "string",
          "optional": true,
          "system": true
        },
        "entity": {
          "name": "entity",
          "label": "Record",
          "type": "string",
          "optional": true,
          "system": true
        },
        "beforeState": {
          "name": "beforeState",
          "label": "Before state",
          "type": "json",
          "optional": true,
          "system": true
        },
        "afterState": {
          "name": "afterState",
          "label": "After state",
          "type": "json",
          "optional": true,
          "system": true
        }
      },
      "list": [
        "createdAt",
        "actor",
        "action",
        "entity"
      ],
      "form": [],
      "search": true,
      "access": {
        "list": [
          "TRANSPORT_HEAD"
        ],
        "detail": [
          "TRANSPORT_HEAD"
        ],
        "create": [],
        "update": [],
        "delete": []
      },
      "owner": {},
      "sortable": [
        "createdAt",
        "updatedAt",
        "actor",
        "action",
        "entity",
        "beforeState",
        "afterState"
      ],
      "facets": {
        "enums": [],
        "booleans": [],
        "fks": []
      }
    }
  },
  "includes": {
    "Student": {
      "applications": "TransportApplication",
      "emergencyContacts": "EmergencyContact",
      "vouchers": "FeeVoucher",
      "complaints": "Complaint"
    },
    "EmergencyContact": {},
    "TransportApplication": {
      "vouchers": "FeeVoucher",
      "cards": "BusCard"
    },
    "FeeVoucher": {},
    "Route": {
      "stops": "RouteStop",
      "schedules": "RouteSchedule"
    },
    "RouteStop": {},
    "RouteSchedule": {},
    "Bus": {
      "driverAssignments": "BusDriverAssignment",
      "routeAssignments": "BusRouteAssignment",
      "maintenance": "MaintenanceLog",
      "cards": "BusCard"
    },
    "Driver": {
      "busAssignments": "BusDriverAssignment",
      "trips": "Trip"
    },
    "BusDriverAssignment": {},
    "BusRouteAssignment": {},
    "MaintenanceLog": {},
    "BusCard": {},
    "IoTDevice": {},
    "LiveBusLocation": {},
    "GpsLog": {},
    "Trip": {
      "issues": "BusIssue"
    },
    "BusIssue": {},
    "Complaint": {},
    "Announcement": {},
    "SystemConfig": {},
    "AuditLog": {}
  },
  "workflows": {
    "busCardFlow": {
      "name": "busCardFlow",
      "label": "Bus card lifecycle",
      "entity": "BusCard",
      "initial": "ACTIVE",
      "states": [
        "ACTIVE",
        "SUSPENDED",
        "REVOKED",
        "EXPIRED"
      ],
      "final": [
        "REVOKED",
        "EXPIRED"
      ],
      "transitions": [
        {
          "action": "suspendCard",
          "label": "Suspend",
          "from": [
            "ACTIVE"
          ],
          "to": "SUSPENDED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Suspended at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your bus card is suspended."
            }
          ]
        },
        {
          "action": "reactivateCard",
          "label": "Reactivate",
          "from": [
            "SUSPENDED"
          ],
          "to": "ACTIVE",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Active at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your bus card is active again."
            }
          ]
        },
        {
          "action": "revokeCard",
          "label": "Revoke",
          "from": [
            "ACTIVE",
            "SUSPENDED"
          ],
          "to": "REVOKED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "confirm": "Revoke this card permanently?",
          "danger": true,
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Revoked at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your bus card was revoked."
            }
          ]
        },
        {
          "action": "expireCard",
          "label": "Expire",
          "from": [
            "ACTIVE",
            "SUSPENDED"
          ],
          "to": "EXPIRED",
          "roles": [],
          "http": false,
          "note": "none",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Expired at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your bus card has expired."
            }
          ],
          "timeout": "0s"
        }
      ]
    },
    "busFlow": {
      "name": "busFlow",
      "label": "Bus lifecycle",
      "entity": "Bus",
      "initial": "ACTIVE",
      "states": [
        "ACTIVE",
        "INACTIVE",
        "UNDER_MAINTENANCE",
        "RETIRED"
      ],
      "final": [
        "RETIRED"
      ],
      "transitions": [
        {
          "action": "toMaintenance",
          "label": "Send to maintenance",
          "from": [
            "ACTIVE",
            "INACTIVE"
          ],
          "to": "UNDER_MAINTENANCE",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Under maintenance at"
              ]
            }
          ]
        },
        {
          "action": "backToService",
          "label": "Back in service",
          "from": [
            "UNDER_MAINTENANCE",
            "INACTIVE"
          ],
          "to": "ACTIVE",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Active at"
              ]
            }
          ]
        },
        {
          "action": "deactivateBus",
          "label": "Take out of use",
          "from": [
            "ACTIVE"
          ],
          "to": "INACTIVE",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Inactive at"
              ]
            }
          ]
        },
        {
          "action": "retireBus",
          "label": "Retire",
          "from": [
            "ACTIVE",
            "INACTIVE",
            "UNDER_MAINTENANCE"
          ],
          "to": "RETIRED",
          "roles": [
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "confirm": "Retire this bus permanently?",
          "danger": true,
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Retired at"
              ]
            }
          ]
        }
      ]
    },
    "busIssueFlow": {
      "name": "busIssueFlow",
      "label": "Bus issue lifecycle",
      "entity": "BusIssue",
      "initial": "OPEN",
      "states": [
        "OPEN",
        "IN_PROGRESS",
        "RESOLVED",
        "CLOSED"
      ],
      "final": [
        "CLOSED"
      ],
      "transitions": [
        {
          "action": "takeIssue",
          "label": "Take it on",
          "from": [
            "OPEN"
          ],
          "to": "IN_PROGRESS",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "In progress at"
              ]
            }
          ]
        },
        {
          "action": "resolveIssue",
          "label": "Resolve",
          "from": [
            "OPEN",
            "IN_PROGRESS"
          ],
          "to": "RESOLVED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Resolved at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your reported issue was resolved."
            }
          ]
        },
        {
          "action": "closeIssue",
          "label": "Close",
          "from": [
            "RESOLVED"
          ],
          "to": "CLOSED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Closed at"
              ]
            }
          ]
        }
      ]
    },
    "complaintFlow": {
      "name": "complaintFlow",
      "label": "Complaint lifecycle",
      "entity": "Complaint",
      "initial": "OPEN",
      "states": [
        "OPEN",
        "IN_PROGRESS",
        "RESOLVED",
        "CLOSED"
      ],
      "final": [
        "CLOSED"
      ],
      "transitions": [
        {
          "action": "takeComplaint",
          "label": "Take ownership",
          "from": [
            "OPEN"
          ],
          "to": "IN_PROGRESS",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "In progress at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your complaint is being looked at."
            }
          ]
        },
        {
          "action": "resolveComplaint",
          "label": "Resolve",
          "from": [
            "OPEN",
            "IN_PROGRESS"
          ],
          "to": "RESOLVED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Resolved at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your complaint was resolved."
            }
          ]
        },
        {
          "action": "closeComplaint",
          "label": "Close",
          "from": [
            "RESOLVED"
          ],
          "to": "CLOSED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Closed at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your complaint is closed."
            }
          ]
        }
      ]
    },
    "feeVoucherFlow": {
      "name": "feeVoucherFlow",
      "label": "Fee voucher lifecycle",
      "entity": "FeeVoucher",
      "initial": "UPLOADED",
      "states": [
        "UPLOADED",
        "UNDER_REVIEW",
        "VERIFIED",
        "REJECTED"
      ],
      "final": [
        "VERIFIED",
        "REJECTED"
      ],
      "transitions": [
        {
          "action": "reviewVoucher",
          "label": "Start checking",
          "from": [
            "UPLOADED"
          ],
          "to": "UNDER_REVIEW",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Under review at"
              ]
            }
          ]
        },
        {
          "action": "verifyVoucher",
          "label": "Verify payment",
          "from": [
            "UPLOADED",
            "UNDER_REVIEW"
          ],
          "to": "VERIFIED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Verified at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your fee voucher is verified."
            }
          ]
        },
        {
          "action": "rejectVoucher",
          "label": "Reject",
          "from": [
            "UPLOADED",
            "UNDER_REVIEW"
          ],
          "to": "REJECTED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Rejected at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your fee voucher was rejected. Please upload a new one."
            }
          ]
        }
      ]
    },
    "maintenanceLogFlow": {
      "name": "maintenanceLogFlow",
      "label": "Maintenance lifecycle",
      "entity": "MaintenanceLog",
      "initial": "SCHEDULED",
      "states": [
        "SCHEDULED",
        "IN_PROGRESS",
        "COMPLETED"
      ],
      "final": [
        "COMPLETED"
      ],
      "transitions": [
        {
          "action": "startMaintenance",
          "label": "Start work",
          "from": [
            "SCHEDULED"
          ],
          "to": "IN_PROGRESS",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "In progress at"
              ]
            },
            {
              "kind": "transition",
              "entity": "Bus",
              "action": "Send to maintenance"
            }
          ]
        },
        {
          "action": "completeMaintenance",
          "label": "Complete",
          "from": [
            "IN_PROGRESS"
          ],
          "to": "COMPLETED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "requireFields": [
            "Cost"
          ],
          "effects": [
            {
              "kind": "transition",
              "entity": "Bus",
              "action": "Back in service"
            }
          ]
        }
      ]
    },
    "routeFlow": {
      "name": "routeFlow",
      "label": "Route lifecycle",
      "entity": "Route",
      "initial": "ACTIVE",
      "states": [
        "ACTIVE",
        "SUSPENDED",
        "TEMPORARILY_CLOSED",
        "RETIRED"
      ],
      "final": [
        "RETIRED"
      ],
      "transitions": [
        {
          "action": "suspendRoute",
          "label": "Suspend",
          "from": [
            "ACTIVE"
          ],
          "to": "SUSPENDED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Suspended at",
                "State note"
              ]
            }
          ]
        },
        {
          "action": "closeRoute",
          "label": "Close temporarily",
          "from": [
            "ACTIVE"
          ],
          "to": "TEMPORARILY_CLOSED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Temporarily closed at",
                "State note"
              ]
            }
          ]
        },
        {
          "action": "reopenRoute",
          "label": "Reopen",
          "from": [
            "SUSPENDED",
            "TEMPORARILY_CLOSED"
          ],
          "to": "ACTIVE",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Active at"
              ]
            }
          ]
        },
        {
          "action": "retireRoute",
          "label": "Retire",
          "from": [
            "ACTIVE",
            "SUSPENDED",
            "TEMPORARILY_CLOSED"
          ],
          "to": "RETIRED",
          "roles": [
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "confirm": "Retire this route permanently?",
          "danger": true,
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Retired at"
              ]
            }
          ]
        }
      ]
    },
    "studentFlow": {
      "name": "studentFlow",
      "label": "Student lifecycle",
      "entity": "Student",
      "initial": "AWAITING_APPROVAL",
      "states": [
        "AWAITING_APPROVAL",
        "APPROVED",
        "DEACTIVATED"
      ],
      "final": [],
      "transitions": [
        {
          "action": "approveStudent",
          "label": "Approve student",
          "from": [
            "AWAITING_APPROVAL"
          ],
          "to": "APPROVED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Approved at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your NUML account is approved. You can now apply for transport."
            }
          ]
        },
        {
          "action": "deactivateStudent",
          "label": "Deactivate",
          "from": [
            "AWAITING_APPROVAL",
            "APPROVED"
          ],
          "to": "DEACTIVATED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "confirm": "Deactivate this student account?",
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Deactivated at",
                "State note"
              ]
            }
          ]
        },
        {
          "action": "reactivateStudent",
          "label": "Reactivate",
          "from": [
            "DEACTIVATED"
          ],
          "to": "APPROVED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Approved at"
              ]
            }
          ]
        }
      ]
    },
    "transportApplicationFlow": {
      "name": "transportApplicationFlow",
      "label": "Transport application lifecycle",
      "entity": "TransportApplication",
      "initial": "PENDING",
      "states": [
        "PENDING",
        "UNDER_REVIEW",
        "APPROVED",
        "REJECTED",
        "CANCELLED"
      ],
      "final": [
        "REJECTED",
        "CANCELLED"
      ],
      "transitions": [
        {
          "action": "startReview",
          "label": "Start review",
          "from": [
            "PENDING"
          ],
          "to": "UNDER_REVIEW",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Under review at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your transport application is under review."
            }
          ]
        },
        {
          "action": "approveApplication",
          "label": "Approve",
          "from": [
            "UNDER_REVIEW"
          ],
          "to": "APPROVED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Approved at"
              ]
            },
            {
              "kind": "notify",
              "title": "Your transport application is approved."
            }
          ]
        },
        {
          "action": "rejectApplication",
          "label": "Reject",
          "from": [
            "PENDING",
            "UNDER_REVIEW"
          ],
          "to": "REJECTED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Rejected at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your transport application was rejected."
            }
          ]
        },
        {
          "action": "cancelApplication",
          "label": "Cancel application",
          "from": [
            "PENDING"
          ],
          "to": "CANCELLED",
          "roles": [
            "STUDENT"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "confirm": "Cancel this application?",
          "rules": [
            "Only the student on this transport application can do this."
          ],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Cancelled at"
              ]
            }
          ]
        }
      ]
    },
    "tripFlow": {
      "name": "tripFlow",
      "label": "Trip lifecycle",
      "entity": "Trip",
      "initial": "SCHEDULED",
      "states": [
        "SCHEDULED",
        "ONGOING",
        "DELAYED",
        "COMPLETED",
        "CANCELLED"
      ],
      "final": [
        "COMPLETED",
        "CANCELLED"
      ],
      "transitions": [
        {
          "action": "startTrip",
          "label": "Start trip",
          "from": [
            "SCHEDULED",
            "DELAYED"
          ],
          "to": "ONGOING",
          "roles": [
            "DRIVER",
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Actual start"
              ]
            }
          ]
        },
        {
          "action": "markDelayed",
          "label": "Report delay",
          "from": [
            "SCHEDULED",
            "ONGOING"
          ],
          "to": "DELAYED",
          "roles": [
            "DRIVER",
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [
            {
              "name": "delayMinutes",
              "label": "Delay (minutes)",
              "type": "int",
              "required": true
            }
          ],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Delayed at",
                "State note"
              ]
            },
            {
              "kind": "notify",
              "title": "Your bus is running late."
            }
          ]
        },
        {
          "action": "endTrip",
          "label": "End trip",
          "from": [
            "ONGOING",
            "DELAYED"
          ],
          "to": "COMPLETED",
          "roles": [
            "DRIVER",
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "optional",
          "input": [],
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Actual end"
              ]
            }
          ]
        },
        {
          "action": "cancelTrip",
          "label": "Cancel",
          "from": [
            "SCHEDULED",
            "DELAYED"
          ],
          "to": "CANCELLED",
          "roles": [
            "ADMIN",
            "TRANSPORT_HEAD"
          ],
          "http": true,
          "note": "required",
          "input": [],
          "confirm": "Cancel this trip?",
          "effects": [
            {
              "kind": "set",
              "fields": [
                "Cancelled at",
                "State note"
              ]
            }
          ]
        }
      ]
    }
  },
  "procedures": {
    "issueCard": {
      "name": "issueCard",
      "kebab": "issue-card",
      "label": "Issue bus card",
      "entity": "TransportApplication",
      "roles": [
        "ADMIN",
        "TRANSPORT_HEAD"
      ],
      "when": [
        "APPROVED"
      ],
      "input": [
        {
          "name": "bus",
          "label": "Bus",
          "type": "ref",
          "required": true,
          "entity": "Bus"
        },
        {
          "name": "validUntil",
          "label": "Valid until",
          "type": "date",
          "required": true
        }
      ]
    }
  },
  "registration": {
    "name": "studentSignup",
    "minPassword": 8,
    "fields": [
      {
        "name": "studentId",
        "label": "Student id",
        "type": "string",
        "required": true,
        "max": 120
      },
      {
        "name": "firstName",
        "label": "First name",
        "type": "string",
        "required": true,
        "max": 120
      },
      {
        "name": "lastName",
        "label": "Last name",
        "type": "string",
        "required": true,
        "max": 120
      },
      {
        "name": "phone",
        "label": "Phone",
        "type": "string",
        "required": false
      },
      {
        "name": "department",
        "label": "Department",
        "type": "string",
        "required": true,
        "max": 120
      },
      {
        "name": "program",
        "label": "Program",
        "type": "string",
        "required": true,
        "max": 120
      },
      {
        "name": "semester",
        "label": "Semester",
        "type": "int",
        "required": true
      },
      {
        "name": "sessionYear",
        "label": "Session year",
        "type": "string",
        "required": true,
        "max": 120
      }
    ]
  },
  "labels": {
    "entities": {
      "Student": {
        "name": "Student",
        "plural": "Students",
        "icon": "GraduationCap"
      },
      "EmergencyContact": {
        "name": "Emergency contact",
        "plural": "Emergency contacts",
        "icon": "Phone"
      },
      "TransportApplication": {
        "name": "Application",
        "plural": "Applications",
        "icon": "ClipboardList"
      },
      "FeeVoucher": {
        "name": "Fee voucher",
        "plural": "Fee vouchers",
        "icon": "Receipt"
      },
      "Route": {
        "name": "Route",
        "plural": "Routes",
        "icon": "Route"
      },
      "RouteStop": {
        "name": "Stop",
        "plural": "Stops",
        "icon": "MapPinned"
      },
      "RouteSchedule": {
        "name": "Schedule",
        "plural": "Schedules",
        "icon": "CalendarClock"
      },
      "Bus": {
        "name": "Bus",
        "plural": "Buses",
        "icon": "Bus"
      },
      "Driver": {
        "name": "Driver",
        "plural": "Drivers",
        "icon": "UserCog"
      },
      "BusDriverAssignment": {
        "name": "Driver assignment",
        "plural": "Driver assignments",
        "icon": "Link"
      },
      "BusRouteAssignment": {
        "name": "Route assignment",
        "plural": "Route assignments",
        "icon": "Waypoints"
      },
      "MaintenanceLog": {
        "name": "Maintenance job",
        "plural": "Maintenance",
        "icon": "Wrench"
      },
      "BusCard": {
        "name": "Bus card",
        "plural": "Bus cards",
        "icon": "CreditCard"
      },
      "IoTDevice": {
        "name": "GPS device",
        "plural": "GPS devices",
        "icon": "Satellite"
      },
      "LiveBusLocation": {
        "name": "Live location",
        "plural": "Live locations",
        "icon": "Radio"
      },
      "GpsLog": {
        "name": "GPS fix",
        "plural": "GPS history",
        "icon": "History"
      },
      "Trip": {
        "name": "Trip",
        "plural": "Trips",
        "icon": "CalendarDays"
      },
      "BusIssue": {
        "name": "Bus issue",
        "plural": "Bus issues",
        "icon": "TriangleAlert"
      },
      "Complaint": {
        "name": "Complaint",
        "plural": "Complaints",
        "icon": "MessageSquareWarning"
      },
      "Announcement": {
        "name": "Announcement",
        "plural": "Announcements",
        "icon": "Megaphone"
      },
      "SystemConfig": {
        "name": "Setting",
        "plural": "System settings",
        "icon": "SlidersHorizontal"
      },
      "AuditLog": {
        "name": "Audit entry",
        "plural": "Audit log",
        "icon": "ScrollText"
      }
    },
    "states": {
      "studentFlow": {
        "AWAITING_APPROVAL": {
          "text": "Awaiting approval",
          "tone": "warning"
        },
        "APPROVED": {
          "text": "Approved",
          "tone": "success"
        },
        "DEACTIVATED": {
          "text": "Deactivated",
          "tone": "muted"
        }
      },
      "transportApplicationFlow": {
        "PENDING": {
          "text": "Pending",
          "tone": "warning"
        },
        "UNDER_REVIEW": {
          "text": "Under review",
          "tone": "info"
        },
        "APPROVED": {
          "text": "Approved",
          "tone": "success"
        },
        "REJECTED": {
          "text": "Rejected",
          "tone": "danger"
        },
        "CANCELLED": {
          "text": "Cancelled",
          "tone": "muted"
        }
      },
      "feeVoucherFlow": {
        "UPLOADED": {
          "text": "Uploaded",
          "tone": "warning"
        },
        "UNDER_REVIEW": {
          "text": "Being checked",
          "tone": "info"
        },
        "VERIFIED": {
          "text": "Verified",
          "tone": "success"
        },
        "REJECTED": {
          "text": "Rejected",
          "tone": "danger"
        }
      },
      "busCardFlow": {
        "ACTIVE": {
          "text": "Active",
          "tone": "success"
        },
        "SUSPENDED": {
          "text": "Suspended",
          "tone": "warning"
        },
        "REVOKED": {
          "text": "Revoked",
          "tone": "danger"
        },
        "EXPIRED": {
          "text": "Expired",
          "tone": "muted"
        }
      },
      "tripFlow": {
        "SCHEDULED": {
          "text": "Scheduled",
          "tone": "neutral"
        },
        "ONGOING": {
          "text": "On the road",
          "tone": "info"
        },
        "DELAYED": {
          "text": "Delayed",
          "tone": "warning"
        },
        "COMPLETED": {
          "text": "Completed",
          "tone": "success"
        },
        "CANCELLED": {
          "text": "Cancelled",
          "tone": "muted"
        }
      },
      "busIssueFlow": {
        "OPEN": {
          "text": "Open",
          "tone": "danger"
        },
        "IN_PROGRESS": {
          "text": "In progress",
          "tone": "info"
        },
        "RESOLVED": {
          "text": "Resolved",
          "tone": "success"
        },
        "CLOSED": {
          "text": "Closed",
          "tone": "muted"
        }
      },
      "complaintFlow": {
        "OPEN": {
          "text": "Open",
          "tone": "warning"
        },
        "IN_PROGRESS": {
          "text": "In progress",
          "tone": "info"
        },
        "RESOLVED": {
          "text": "Resolved",
          "tone": "success"
        },
        "CLOSED": {
          "text": "Closed",
          "tone": "muted"
        }
      },
      "maintenanceLogFlow": {
        "SCHEDULED": {
          "text": "Scheduled",
          "tone": "neutral"
        },
        "IN_PROGRESS": {
          "text": "In the workshop",
          "tone": "info"
        },
        "COMPLETED": {
          "text": "Done",
          "tone": "success"
        }
      },
      "busFlow": {
        "ACTIVE": {
          "text": "In service",
          "tone": "success"
        },
        "INACTIVE": {
          "text": "Out of use",
          "tone": "muted"
        },
        "UNDER_MAINTENANCE": {
          "text": "In maintenance",
          "tone": "warning"
        },
        "RETIRED": {
          "text": "Retired",
          "tone": "muted"
        }
      },
      "routeFlow": {
        "ACTIVE": {
          "text": "Running",
          "tone": "success"
        },
        "SUSPENDED": {
          "text": "Suspended",
          "tone": "warning"
        },
        "TEMPORARILY_CLOSED": {
          "text": "Temporarily closed",
          "tone": "warning"
        },
        "RETIRED": {
          "text": "Retired",
          "tone": "muted"
        }
      }
    },
    "enums": {},
    "bands": {},
    "formats": {}
  },
  "text": {},
  "erd": {
    "module": "bustrackr",
    "tables": [
      {
        "id": "Student",
        "name": "Student",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "userId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": true,
            "nullable": true
          },
          {
            "name": "studentId",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "firstName",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "lastName",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "email",
            "type": "email",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "fatherName",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "dateOfBirth",
            "type": "date",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "gender",
            "type": "StudentGender",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "phone",
            "type": "phone",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "cnic",
            "type": "string",
            "isUnique": true,
            "nullable": true
          },
          {
            "name": "department",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "program",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "semester",
            "type": "int",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "sessionYear",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "profilePhoto",
            "type": "image",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "address",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "approvedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "deactivatedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "StudentState"
          }
        ]
      },
      {
        "id": "EmergencyContact",
        "name": "EmergencyContact",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "studentId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "name",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "relationship",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "phone",
            "type": "phone",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "altPhone",
            "type": "phone",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "isActive",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          }
        ]
      },
      {
        "id": "TransportApplication",
        "name": "TransportApplication",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "studentId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "academicYear",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "semester",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "pickupStopId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "dropoffStopId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "remarks",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "adminRemarks",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "underReviewAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "approvedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "rejectedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "cancelledAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "TransportApplicationState"
          }
        ]
      },
      {
        "id": "FeeVoucher",
        "name": "FeeVoucher",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "applicationId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "studentId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "file",
            "type": "file",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "amount",
            "type": "money",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "bankName",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "transactionRef",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "paidDate",
            "type": "date",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "rejectionReason",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "underReviewAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "verifiedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "rejectedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "FeeVoucherState"
          }
        ]
      },
      {
        "id": "Route",
        "name": "Route",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "routeCode",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "name",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "startPoint",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "endPoint",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "distanceKm",
            "type": "decimal",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "estimatedTime",
            "type": "int",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "fareAmount",
            "type": "money",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "description",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "suspendedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "temporarilyClosedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "activeAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "retiredAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "RouteState"
          }
        ]
      },
      {
        "id": "RouteStop",
        "name": "RouteStop",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "stopName",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "stopOrder",
            "type": "int",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "landmark",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "location",
            "type": "geo",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "estimatedETA",
            "type": "int",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "RouteSchedule",
        "name": "RouteSchedule",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "dayOfWeek",
            "type": "RouteScheduleDayOfWeek",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "departureTime",
            "type": "time",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "arrivalTime",
            "type": "time",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "isActive",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          }
        ]
      },
      {
        "id": "Bus",
        "name": "Bus",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "busNumber",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "registrationPlate",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "make",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "model",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "year",
            "type": "int",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "capacity",
            "type": "int",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "seatsUsed",
            "type": "int",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "insuranceExpiry",
            "type": "date",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "lastServiceDate",
            "type": "date",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "notes",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "underMaintenanceAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "activeAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "inactiveAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "retiredAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "lastTripAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "BusState"
          }
        ]
      },
      {
        "id": "Driver",
        "name": "Driver",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "firstName",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "lastName",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "email",
            "type": "email",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "employeeId",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "phone",
            "type": "phone",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "licenseNumber",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "licenseExpiry",
            "type": "date",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "experience",
            "type": "int",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "profilePhoto",
            "type": "image",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "isAvailable",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          }
        ]
      },
      {
        "id": "BusDriverAssignment",
        "name": "BusDriverAssignment",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "driverId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "assignedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "removedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "notes",
            "type": "text",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "BusRouteAssignment",
        "name": "BusRouteAssignment",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "assignedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "removedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "MaintenanceLog",
        "name": "MaintenanceLog",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "title",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "description",
            "type": "text",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "scheduledDate",
            "type": "date",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "completedDate",
            "type": "date",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "cost",
            "type": "money",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "serviceProvider",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "notes",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "inProgressAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "MaintenanceLogState"
          }
        ]
      },
      {
        "id": "BusCard",
        "name": "BusCard",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "applicationId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "studentId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "qrCode",
            "type": "string",
            "isUnique": true,
            "nullable": true
          },
          {
            "name": "validFrom",
            "type": "date",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "validUntil",
            "type": "date",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "suspensionReason",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "revocationReason",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "suspendedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "activeAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "revokedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "expiredAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "BusCardState"
          }
        ]
      },
      {
        "id": "IoTDevice",
        "name": "IoTDevice",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "deviceUID",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "simNumber",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "simProvider",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "firmwareVersion",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "isSimulated",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "isOnline",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "lastPingAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "installedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": false
          }
        ]
      },
      {
        "id": "LiveBusLocation",
        "name": "LiveBusLocation",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "deviceId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "position",
            "type": "geo",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "speed",
            "type": "decimal",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "accuracy",
            "type": "decimal",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "recordedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "GpsLog",
        "name": "GpsLog",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "deviceId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "tripId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "position",
            "type": "geo",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "speed",
            "type": "decimal",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "recordedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "Trip",
        "name": "Trip",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "routeId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "driverId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "scheduledStart",
            "type": "datetime",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "scheduledEnd",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "actualStart",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "actualEnd",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "delayMinutes",
            "type": "int",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "cancelReason",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "notes",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "delayedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "cancelledAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "TripState"
          }
        ]
      },
      {
        "id": "BusIssue",
        "name": "BusIssue",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "busId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "tripId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "driverId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "issueType",
            "type": "BusIssueIssueType",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "description",
            "type": "text",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "location",
            "type": "geo",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "resolutionNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "inProgressAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "resolvedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "closedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "BusIssueState"
          }
        ]
      },
      {
        "id": "Complaint",
        "name": "Complaint",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "reference",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "studentId",
            "type": "String",
            "isForeignKey": true,
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "subject",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "description",
            "type": "text",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "attachment",
            "type": "file",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "resolutionNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "inProgressAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "resolvedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "closedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "stateNote",
            "type": "text",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "state",
            "type": "ComplaintState"
          }
        ]
      },
      {
        "id": "Announcement",
        "name": "Announcement",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "title",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "body",
            "type": "text",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "targetRole",
            "type": "AnnouncementTargetRole",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "isActive",
            "type": "boolean",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "publishedAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "expiresAt",
            "type": "datetime",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "SystemConfig",
        "name": "SystemConfig",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "key",
            "type": "string",
            "isUnique": true,
            "nullable": false
          },
          {
            "name": "value",
            "type": "string",
            "isUnique": false,
            "nullable": false
          },
          {
            "name": "description",
            "type": "string",
            "isUnique": false,
            "nullable": true
          }
        ]
      },
      {
        "id": "AuditLog",
        "name": "AuditLog",
        "expose": "crud",
        "columns": [
          {
            "name": "id",
            "type": "String",
            "isPrimaryKey": true
          },
          {
            "name": "actor",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "action",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "entity",
            "type": "string",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "beforeState",
            "type": "json",
            "isUnique": false,
            "nullable": true
          },
          {
            "name": "afterState",
            "type": "json",
            "isUnique": false,
            "nullable": true
          }
        ]
      }
    ],
    "relations": [
      {
        "id": "EmergencyContact_student",
        "fromTable": "EmergencyContact",
        "toTable": "Student",
        "fromColumns": [
          "studentId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Cascade",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "TransportApplication_student",
        "fromTable": "TransportApplication",
        "toTable": "Student",
        "fromColumns": [
          "studentId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "TransportApplication_route",
        "fromTable": "TransportApplication",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "TransportApplication_pickupStop",
        "fromTable": "TransportApplication",
        "toTable": "RouteStop",
        "fromColumns": [
          "pickupStopId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "SetNull",
        "optional": true,
        "oneToOne": false
      },
      {
        "id": "TransportApplication_dropoffStop",
        "fromTable": "TransportApplication",
        "toTable": "RouteStop",
        "fromColumns": [
          "dropoffStopId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "SetNull",
        "optional": true,
        "oneToOne": false
      },
      {
        "id": "FeeVoucher_application",
        "fromTable": "FeeVoucher",
        "toTable": "TransportApplication",
        "fromColumns": [
          "applicationId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "FeeVoucher_student",
        "fromTable": "FeeVoucher",
        "toTable": "Student",
        "fromColumns": [
          "studentId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "RouteStop_route",
        "fromTable": "RouteStop",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Cascade",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "RouteSchedule_route",
        "fromTable": "RouteSchedule",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Cascade",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusDriverAssignment_bus",
        "fromTable": "BusDriverAssignment",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusDriverAssignment_driver",
        "fromTable": "BusDriverAssignment",
        "toTable": "Driver",
        "fromColumns": [
          "driverId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusRouteAssignment_bus",
        "fromTable": "BusRouteAssignment",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusRouteAssignment_route",
        "fromTable": "BusRouteAssignment",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "MaintenanceLog_bus",
        "fromTable": "MaintenanceLog",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusCard_application",
        "fromTable": "BusCard",
        "toTable": "TransportApplication",
        "fromColumns": [
          "applicationId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusCard_student",
        "fromTable": "BusCard",
        "toTable": "Student",
        "fromColumns": [
          "studentId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": true
      },
      {
        "id": "BusCard_bus",
        "fromTable": "BusCard",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusCard_route",
        "fromTable": "BusCard",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "IoTDevice_bus",
        "fromTable": "IoTDevice",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": true
      },
      {
        "id": "LiveBusLocation_device",
        "fromTable": "LiveBusLocation",
        "toTable": "IoTDevice",
        "fromColumns": [
          "deviceId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Cascade",
        "optional": false,
        "oneToOne": true
      },
      {
        "id": "GpsLog_device",
        "fromTable": "GpsLog",
        "toTable": "IoTDevice",
        "fromColumns": [
          "deviceId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Cascade",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "GpsLog_trip",
        "fromTable": "GpsLog",
        "toTable": "Trip",
        "fromColumns": [
          "tripId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "SetNull",
        "optional": true,
        "oneToOne": false
      },
      {
        "id": "Trip_bus",
        "fromTable": "Trip",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "Trip_route",
        "fromTable": "Trip",
        "toTable": "Route",
        "fromColumns": [
          "routeId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "Trip_driver",
        "fromTable": "Trip",
        "toTable": "Driver",
        "fromColumns": [
          "driverId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "SetNull",
        "optional": true,
        "oneToOne": false
      },
      {
        "id": "BusIssue_bus",
        "fromTable": "BusIssue",
        "toTable": "Bus",
        "fromColumns": [
          "busId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "BusIssue_trip",
        "fromTable": "BusIssue",
        "toTable": "Trip",
        "fromColumns": [
          "tripId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "SetNull",
        "optional": true,
        "oneToOne": false
      },
      {
        "id": "BusIssue_driver",
        "fromTable": "BusIssue",
        "toTable": "Driver",
        "fromColumns": [
          "driverId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      },
      {
        "id": "Complaint_student",
        "fromTable": "Complaint",
        "toTable": "Student",
        "fromColumns": [
          "studentId"
        ],
        "toColumns": [
          "id"
        ],
        "onDelete": "Restrict",
        "optional": false,
        "oneToOne": false
      }
    ]
  }
};

export const STUDIO_REV = "558707d4aea9";
