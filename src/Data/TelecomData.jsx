import ftu from "../assets/Product/ftu.jpeg"

const TelecomData = [
    {
        title: "Fan Tray Unit (FTU) Controller",
        image: ftu,
        desc: "Highly Reliable Fan Tray Unit controller for cooling system of Telecom backbone, supports Fixed and variable speed control, with FG & RD type feedback monitoring. Wide range of product supports 2 Wire, 3 wire, 4 Wire BLDC fan controller with Linear & Differential speed control algorithm for efficient thermal management of Base station, Battery & Communication Rack.",
        features: ["Suitable for indoor /outdoor Telecom BTS, Battery & Communication Rack",
            "Precise Temperature monitoring using single /dual sensor interface , Support (Optional) Humidity monitoring.",
            "Local display of parameter and alarms over LED/LCD Display .",
            "Efficient control of fan speed to achieve optimal cooling Vs power consumption.",
            "Support 2, 3, 4 Wire fan of PWM /Analog having FG /RD type of feedback",
            "Potential free contact for external alarm monitoring.",
            "RS485, Ethernet Communication for remote data interface .",
            "Support variable setpoint to achieve customised cooling requirement."],
        specifications: [
            {
                description: "Model, Mounting & Control",
                details: "Varies by manufacturer (e.g., APC, Delta, Avtech). Rack-mounted (1U or 2U). PWM fan speed control based on temperature.",
            },
            {
                description: "Power Input, Consumption & Redundancy",
                details: "12V DC or 5V DC input. Power consumption: 5W to 15W. Optional dual power inputs for failover.",
            },
            {
                description: "Operating Conditions & Fan Speed",
                details: "Operating temperature range: 0°C to 70°C. Humidity range: 5% to 90% (non-condensing). Fan speed: Up to 6000 RPM, depending on fan size.",
            },
            {
                description: "Alerts & Monitoring",
                details: "Fan fail, high temperature, fan speed alerts. Monitoring via web interface or SNMP-based systems.",
            },
            {
                description: "Fan Capacity, Redundancy & Fail-Safe",
                details: "Supports 1–8 fans (40mm to 120mm). Redundant fans with hot-swappable support. Fail-safe mode engages full fan speed if a fault is detected.",
            },
        ]
    },
    {
        title: "Heat Exchanger (HEX) Controller",
        image: "",
        desc: "Highly Reliable heat Exchanger controller for cooling system of Telecom ODC Rack, Which Support 4 Fan control With Feedback Monitoring. Controller supports Dual Temperature sensor interface With Local LCD Display, PFC interface PCB & Wide range of Fan Manufacturer.",
        features: ["Suitable for outdoor Telecom BTS, Battery & Communication Rack",
            "Precise Temperature monitoring using dual sensor interface.",
            "Local display of parameter and alarms over LCD Display.",
            "Efficient control of fan speed to achieve optimal cooling Vs power consumption.",
            "Support 4 Wire fan of PWM /Analog having FG type of feedback.",
            "Potential free contact for external alarm monitoring.",
            "RS485 Communication for remote data interface.",
            "Support variable setpoint to achieve customised cooling requirement."],
        specifications: [
            {
                description: "Model, Mounting & Control",
                details: "Varies by manufacturer (e.g., Alfa Laval, Kelvion). Typically rack-mounted (1U or 2U). Controls heat exchange process using temperature and flow rate sensors.",
            },
            {
                description: "Power Input, Consumption & Redundancy",
                details: "Input voltage: 12V DC, 24V DC, or 48V DC. Power consumption: 10W to 50W. Redundant power options for failover.",
            },
            {
                description: "Operating Conditions & Temperature Range",
                details: "Operating temperature range: -10°C to 85°C. Humidity range: 5% to 95% (non-condensing). Heat exchange efficiency varies based on the model and flow rate.",
            },
            {
                description: "Monitoring, Alerts & Communication",
                details: "Real-time temperature, flow rate, and pressure monitoring. Alerts for high/low temperatures, flow issues, and malfunctions. Communication via Modbus, BACnet, or web interface.",
            },
            {
                description: "Flow Control, Redundancy & Fail-Safe",
                details: "Controls liquid/gas flow for optimal heat exchange. Includes redundancy for pumps and valves. Fail-safe mechanisms to prevent overheating or system failure.",
            },
        ]

    },
    {
        title: "AC Panel Controller",
        image: "",
        desc: "Highly Integrated air-conditioning panel controller for cooling system of Industrial/Telecom/Datacentre Rack, This controller monitor various temperature & Control Evapartor and condenser fan, This controller also take care of hearer incase temperature need to maintain at set Point.",
        features: ["Panel controller type of design which is suitable for door mounting.",
            "Monitor temperature of supply air, return air, condenser, evaporator & ambient temperature.",
            "Single set point to manage temperature.",
            "Several types of alarm monitoring and control for robust cooling operation.",
            "Monitor overvoltage, overload types of alarms.",
            "List of settable parameters which help to manage overall operation as per customer need.",
            "Front side display with LED indicator to monitor parameters and alarms.",
            "RS485 MODBUS communication for external alarm integration."]
    },
    {
        title: "AC Panel Controller",
        image: "",
        desc: "Highly Integrated air-conditioning panel controller for cooling system of Industrial/Telecom/Datacentre Rack, This controller monitor various temperature & Control Evapartor and condenser fan, This controller also take care of hearer incase temperature need to maintain at set Point.",
        features: ["Panel controller type of design which is suitable for door mounting.",
            "Monitor temperature of supply air, return air, condenser, evaporator & ambient temperature.",
            "Single set point to manage temperature.",
            "Several types of alarm monitoring and control for robust cooling operation.",
            "Monitor overvoltage, overload types of alarms.",
            "List of settable parameters which help to manage overall operation as per customer need.",
            "Front side display with LED indicator to monitor parameters and alarms.",
            "RS485 MODBUS communication for external alarm integration."]
    },
    {
        title: "AC Panel Controller",
        image: "",
        desc: "Highly Integrated air-conditioning panel controller for cooling system of Industrial/Telecom/Datacentre Rack, This controller monitor various temperature & Control Evapartor and condenser fan, This controller also take care of hearer incase temperature need to maintain at set Point.",
        features: ["Panel controller type of design which is suitable for door mounting.",
            "Monitor temperature of supply air, return air, condenser, evaporator & ambient temperature.",
            "Single set point to manage temperature.",
            "Several types of alarm monitoring and control for robust cooling operation.",
            "Monitor overvoltage, overload types of alarms.",
            "List of settable parameters which help to manage overall operation as per customer need.",
            "Front side display with LED indicator to monitor parameters and alarms.",
            "RS485 MODBUS communication for external alarm integration."]
    },
    {
        title: "AC Panel Controller",
        image: "",
        desc: "Highly Integrated air-conditioning panel controller for cooling system of Industrial/Telecom/Datacentre Rack, This controller monitor various temperature & Control Evapartor and condenser fan, This controller also take care of hearer incase temperature need to maintain at set Point.",
        features: ["Panel controller type of design which is suitable for door mounting.",
            "Monitor temperature of supply air, return air, condenser, evaporator & ambient temperature.",
            "Single set point to manage temperature.",
            "Several types of alarm monitoring and control for robust cooling operation.",
            "Monitor overvoltage, overload types of alarms.",
            "List of settable parameters which help to manage overall operation as per customer need.",
            "Front side display with LED indicator to monitor parameters and alarms.",
            "RS485 MODBUS communication for external alarm integration."]
    }
];

export default TelecomData;