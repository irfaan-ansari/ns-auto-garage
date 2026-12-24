const routineCare = [
  "Engine oil and oil filter replacement, including labour",
  "Brake pad wear, tyre tread and pressure checks",
  "Coolant and brake fluid level checks",
  "Battery test and charging system check",
];

export const plans = [
  {
    title: "4-Cylinder Service Package",
    description:
      "For daily commutes and short city trips. We check the parts that see the most use in stop-start traffic.",
    items: [
      ...routineCare,
      "Engine air filter and cabin filter inspection",
      "Lights, wipers and washer system check",
    ],
  },
  {
    title: "6-Cylinder Service Package",
    featured: true,
    description:
      "For drivers who split their time between city streets and longer journeys. We give extra attention to cooling and ride comfort.",
    items: [
      ...routineCare,
      "Engine air filter and cabin filter inspection",
      "Radiator, coolant hose and drive belt inspection",
      "Steering and suspension wear check",
    ],
  },
  {
    title: "8-Cylinder Service Package",
    description:
      "For larger engines, especially those used for towing or long highway drives. We look for signs of heat stress, leaks and drivetrain wear.",
    items: [
      ...routineCare,
      "Radiator, coolant hose and drive belt inspection",
      "Transmission and differential leak inspection",
      "Engine fault code scan and written findings",
      "Engine and gearbox mount inspection",
    ],
  },
];

export const services: {
  slug: string;
  title: string;
  desc: string;
  jobs: { title: string; description: string; items?: string[] }[];
}[] = [
  {
    slug: "general-car-service-maintenance",
    title: "General Service & Maintenance",
    desc: "Choose a minor or major service based on mileage, past work and the next interval in your owner’s manual.",
    jobs: [
      {
        title: "Minor Car Service",
        description:
          "We review the oil and filter change interval, check fluid levels and look for visible wear on tyres and brakes.",
      },
      {
        title: "Major Car Service",
        description:
          "We compare your last service with the manufacturer's schedule to identify filters, plugs and fluids due for replacement.",
      },
      {
        title: "Full Car Inspection",
        description:
          "We inspect the engine bay, brakes, steering, suspension and tyres, then explain which findings need a closer look.",
      },
      {
        title: "Scheduled Maintenance Service",
        description:
          "We use your mileage and the date of your last visit to work out which service items are due now.",
      },
      {
        title: "Vehicle Health Check",
        description:
          "A quick check of the battery, lights, tyres and fluid levels helps flag issues before a longer trip.",
      },
      {
        title: "Preventive Maintenance Service",
        description:
          "We look for early signs of wear such as cracked belts, ageing hoses and small leaks so you can plan repairs.",
      },
      {
        title: "Digital Vehicle Inspection",
        description:
          "We record inspection findings digitally so you can review the condition of each item and track changes between visits.",
      },
      {
        title: "Service Package Plans",
        description:
          "Compare annual maintenance options by engine size, expected mileage and the number of visits you need.",
      },
      {
        title: "Oil Change Service",
        description:
          "We match the oil specification and filter to your engine and check the final level and surrounding seals for leaks.",
      },
    ],
  },
  {
    slug: "engine-services",
    title: "Engine Services",
    desc: "Track down oil leaks, misfires or a loss of power before deciding between a targeted repair and a rebuild.",
    jobs: [
      {
        title: "Engine Diagnostics",
        description:
          "We compare warning codes with live engine readings to narrow down the cause of rough running or difficult starts.",
      },
      {
        title: "Engine Repair",
        description:
          "Once we identify the fault, we explain which components need repair and which can stay in place.",
      },
      {
        title: "Engine Overhaul",
        description:
          "We inspect internal wear and assess whether renewing seals, bearings or other worn parts can restore engine performance.",
      },
      {
        title: "Engine Rebuild",
        description:
          "We strip and measure internal components, then outline the parts and machining needed before reassembly.",
      },
      {
        title: "Engine Replacement",
        description:
          "We check engine compatibility, mounting points and connections and compare the replacement cost with a rebuild.",
      },
      {
        title: "Engine Oil Leak Repair",
        description:
          "We trace fresh oil back to its source, such as a gasket or shaft seal, and check the area again after repair.",
      },
      {
        title: "Engine Cooling System Repair",
        description:
          "We investigate coolant loss around the engine, including hose connections, pump seals and thermostat housing.",
      },
      {
        title: "Timing Chain Replacement",
        description:
          "We check chain wear, guides and tensioners to identify what needs replacing together.",
      },
      {
        title: "Timing Belt Replacement",
        description:
          "We review the belt interval and service history and include related tensioners or pulleys in the estimate when due.",
      },
      {
        title: "Spark Plug Replacement",
        description:
          "We inspect the old plugs for unusual deposits and match the replacement set to your petrol engine.",
      },
      {
        title: "Fuel System Repair",
        description:
          "We check fuel delivery and pressure to distinguish pump, filter and supply line faults.",
      },
      {
        title: "Fuel Injector Cleaning",
        description:
          "We assess uneven fuel delivery and compare injector performance before and after cleaning.",
      },
      {
        title: "Turbocharger Repair",
        description:
          "We check boost hoses, oil supply and the actuator to find out whether a targeted repair is possible.",
      },
      {
        title: "Turbocharger Replacement",
        description:
          "We identify the cause of turbo failure and check oil lines and intake connections before fitting a replacement.",
      },
      {
        title: "Engine Performance Diagnostics",
        description:
          "For sluggish acceleration, we compare air intake, fuel delivery and boost readings under the conditions you describe.",
      },
    ],
  },
  {
    slug: "transmission-gearbox-services",
    title: "Transmission & Gearbox",
    desc: "Investigate delayed shifts, slipping gears or clutch noise in manual and automatic vehicles.",
    jobs: [
      {
        title: "Gearbox Repair",
        description:
          "We trace whining or grinding to worn gears, bearings or shafts and explain which parts can be repaired.",
      },
      {
        title: "Transmission Repair",
        description:
          "We check how power reaches the wheels, including fluid leaks, mount condition and engagement delays.",
      },
      {
        title: "Automatic Transmission Repair",
        description:
          "We investigate harsh shifts and slipping by comparing fluid condition, pressure readings and shift commands.",
      },
      {
        title: "Manual Gearbox Repair",
        description:
          "We check the gear linkage and clutch release before investigating worn synchronisers or internal gears.",
      },
      {
        title: "DSG Transmission Repair",
        description:
          "We compare dual-clutch wear readings with control unit faults to investigate judder or delayed take-up.",
      },
      {
        title: "CVT Transmission Repair",
        description:
          "We check fluid condition and compare requested and actual drive ratios when acceleration feels uneven.",
      },
      {
        title: "Gearbox Oil Change",
        description:
          "We identify the correct fluid for your gearbox and check whether a filter or sump seal is also due.",
      },
      {
        title: "Gearbox Diagnostics",
        description:
          "We review stored faults and note which gears, speeds or temperatures bring on the problem.",
      },
      {
        title: "Clutch Repair",
        description:
          "We inspect the pedal, release mechanism and hydraulic system for leaks or poor engagement.",
      },
      {
        title: "Clutch Replacement",
        description:
          "We check the clutch disc, pressure plate and release bearing and assess flywheel wear before quoting.",
      },
      {
        title: "Transmission Software Update",
        description:
          "We check whether a manufacturer update applies to your transmission controller and the symptoms reported.",
      },
      {
        title: "Transmission Rebuild",
        description:
          "We inspect internal parts individually and list the seals, bearings and friction components needed for reassembly.",
      },
    ],
  },
  {
    slug: "car-diagnostics-electrical-services",
    title: "Diagnostics & Electrical",
    desc: "Trace warning lights, starting trouble and intermittent faults through scans and electrical tests.",
    jobs: [
      {
        title: "Advanced Car Diagnostics",
        description:
          "We compare readings across vehicle systems to trace faults that return after an earlier repair.",
      },
      {
        title: "Computer Diagnostics",
        description:
          "We scan available control units and explain which codes relate to the problem you reported.",
      },
      {
        title: "ECU Diagnostics",
        description:
          "We check the engine computer's power, ground and communication signals before recommending replacement.",
      },
      {
        title: "ECU Programming",
        description:
          "We confirm software compatibility and explain the coding needed for a replacement or updated control unit.",
      },
      {
        title: "Electrical System Repair",
        description:
          "We trace failed accessories or blown fuses to the affected circuit and test it after repair.",
      },
      {
        title: "Wiring Repair",
        description:
          "We locate damaged cables, loose terminals or corrosion and restore the affected connections.",
      },
      {
        title: "Sensor Replacement",
        description:
          "We compare the sensor signal with expected readings and check its wiring before fitting a new unit.",
      },
      {
        title: "Battery System Diagnostics",
        description:
          "We test battery condition, starting performance and charging output to explain repeated flat batteries.",
      },
      {
        title: "Alternator Repair",
        description:
          "We measure charging output and inspect connections, drive belt and regulator operation.",
      },
      {
        title: "Starter Motor Repair",
        description:
          "We check the starting circuit and motor response to trace clicking or slow cranking.",
      },
      {
        title: "Lighting System Repair",
        description:
          "We test bulbs, connectors, switches and power supply to find the cause of dim or intermittent lights.",
      },
      {
        title: "Electronic Fault Diagnosis",
        description:
          "For intermittent problems, we review when the fault occurs and check communication between affected modules.",
      },
    ],
  },
  {
    slug: "brake-system-services",
    title: "Brake System",
    desc: "Check the cause of squealing, vibration or uneven braking and identify worn parts.",
    jobs: [
      {
        title: "Brake Repair",
        description:
          "We investigate pulling, noise or vibration and explain which brake components account for the symptoms.",
      },
      {
        title: "Brake Inspection",
        description:
          "We assess pad thickness, disc condition, visible leaks and uneven wear across both sides of each axle.",
      },
      {
        title: "Brake Pad Replacement",
        description:
          "We check inner and outer pad wear and inspect disc surfaces and caliper movement when replacing pads.",
      },
      {
        title: "Brake Disc Replacement",
        description:
          "We measure disc thickness and check for distortion, then assess which pads should be renewed with the discs.",
      },
      {
        title: "Brake Disc Resurfacing",
        description:
          "We check surface damage and remaining thickness against the manufacturer's limits to assess whether resurfacing is suitable.",
      },
      {
        title: "Brake Fluid Replacement",
        description:
          "We review the fluid change interval, match the specified fluid and check pedal response after replacement.",
      },
      {
        title: "ABS Diagnostics",
        description:
          "We read anti-lock braking faults and compare wheel speed signals to locate inconsistent readings.",
      },
      {
        title: "ABS Repair",
        description:
          "We confirm whether the issue is in a sensor, wiring or hydraulic unit and retest the affected system.",
      },
      {
        title: "Brake Caliper Repair",
        description:
          "We inspect sticking slide pins, piston movement and seals when one wheel shows unusual pad wear.",
      },
      {
        title: "Brake System Overhaul",
        description:
          "We assess the hydraulic system and braking components together and itemise the work needed on each axle.",
      },
    ],
  },
  {
    slug: "suspension-steering-services",
    title: "Suspension & Steering",
    desc: "Find the source of steering play, uneven tyre wear or knocking over bumps.",
    jobs: [
      {
        title: "Suspension Repair",
        description:
          "We trace knocks and uneven ride height to worn links, springs, mounts or joints.",
      },
      {
        title: "Shock Absorber Replacement",
        description:
          "We inspect dampers for leaks and compare both sides of the axle for uneven movement.",
      },
      {
        title: "Air Suspension Repair",
        description:
          "We look for air leaks and check compressor operation when the vehicle drops while parked.",
      },
      {
        title: "Air Suspension Replacement",
        description:
          "We assess air springs, struts and compressor condition to identify the units that need replacement.",
      },
      {
        title: "Control Arm Replacement",
        description:
          "We inspect the arm, bushes and joint for damage or movement and check alignment after replacement.",
      },
      {
        title: "Bush Replacement",
        description:
          "We locate worn rubber mounts and check whether individual bushes can be replaced separately from the arm.",
      },
      {
        title: "Ball Joint Replacement",
        description:
          "We check joint movement and protective boots and identify whether the joint comes separately or with the arm.",
      },
      {
        title: "Steering Repair",
        description:
          "We trace play or knocking through the steering rack, tie rods and column connections.",
      },
      {
        title: "Power Steering Repair",
        description:
          "We check hydraulic pressure or electric assistance faults according to the steering system fitted.",
      },
      {
        title: "Wheel Alignment",
        description:
          "We measure wheel angles against model specifications and explain any wear that prevents correct adjustment.",
      },
      {
        title: "Wheel Balancing",
        description:
          "We check wheel and tyre assemblies for uneven weight distribution when vibration appears at particular speeds.",
      },
    ],
  },
  {
    slug: "car-air-conditioning-ac-services",
    title: "Car Air Conditioning",
    desc: "Check cooling output and track down leaks, compressor problems or electrical faults.",
    jobs: [
      {
        title: "Car AC Repair",
        description:
          "We trace weak cooling to airflow, refrigerant or mechanical faults and explain the repair options.",
      },
      {
        title: "AC Diagnostics",
        description:
          "We compare vent temperatures and system pressures and check whether the compressor engages when requested.",
      },
      {
        title: "AC Gas Refill",
        description:
          "We check for signs of leakage and match the refrigerant type and quantity to your vehicle.",
      },
      {
        title: "AC Compressor Repair",
        description:
          "We check the clutch, pulley and control valve to see whether the compressor can be repaired.",
      },
      {
        title: "AC Compressor Replacement",
        description:
          "We confirm compressor failure and check for contamination that could affect the replacement unit.",
      },
      {
        title: "AC Condenser Repair",
        description:
          "We inspect the condenser for impact damage, blocked airflow and leaks around the connections.",
      },
      {
        title: "AC Evaporator Repair",
        description:
          "We check for leaks inside the dashboard and explain the access work needed to reach the evaporator.",
      },
      {
        title: "AC Electrical Diagnosis",
        description:
          "We test fuses, relays, pressure sensors and wiring when the air conditioning cuts out unexpectedly.",
      },
      {
        title: "AC Cooling Performance Check",
        description:
          "We compare air temperature and airflow at different vents and fan settings to pinpoint uneven cooling.",
      },
    ],
  },
  {
    slug: "cooling-system-services",
    title: "Cooling System",
    desc: "Investigate rising temperatures and coolant loss across the radiator, pump and thermostat.",
    jobs: [
      {
        title: "Radiator Repair",
        description:
          "We inspect the radiator core, end tanks and hose connections to locate leaks and assess repair options.",
      },
      {
        title: "Radiator Replacement",
        description:
          "We check the fit of the replacement radiator, inspect the mounts and check for leaks after installation.",
      },
      {
        title: "Coolant Leak Repair",
        description:
          "We trace coolant loss to hoses, seals or housings and check that the repaired system holds pressure.",
      },
      {
        title: "Water Pump Replacement",
        description:
          "We inspect pump seals and bearings and check whether related drive components also need attention.",
      },
      {
        title: "Thermostat Replacement",
        description:
          "We compare engine warm-up and coolant flow with expected thermostat operation before replacing the unit.",
      },
      {
        title: "Cooling System Diagnostics",
        description:
          "We compare temperature readings with fan operation and coolant circulation to narrow down the fault.",
      },
      {
        title: "Overheating Repair",
        description:
          "We identify what caused the temperature rise and check whether the engine holds its normal temperature after repair.",
      },
    ],
  },
  {
    slug: "body-shop",
    title: "Body Shop & Paint",
    desc: "Choose anything from a small dent repair to structural work and a full repaint after a collision.",
    jobs: [
      {
        title: "Car Accident Repair",
        description:
          "We record visible damage and prepare an estimate for dent removal, panel replacement and paintwork.",
      },
      {
        title: "Car Collision Repair",
        description:
          "We check behind damaged panels for broken mounts, displaced supports and parts that no longer line up.",
      },
      {
        title: "Chassis Repair",
        description:
          "We assess structural damage against vehicle dimensions and explain which areas need specialist repair.",
      },
      {
        title: "Car Painting Service",
        description:
          "We match the existing colour, prepare the affected panels and plan where to blend the new finish.",
      },
      {
        title: "Calipers Painting",
        description:
          "We assess the caliper finish, discuss colour options and protect the surrounding braking components during painting.",
      },
      {
        title: "Pearl / Able Paint",
        description:
          "We compare finish samples and explain how the base colour and pearl layer affect the match in daylight.",
      },
      {
        title: "Rim Painting Service",
        description:
          "We assess chipped or peeling wheel finishes and help you choose a colour and surface finish.",
      },
      {
        title: "Scratch Removal & Repaint",
        description:
          "We check how deep the scratch runs to determine whether polishing, a local touch-up or repainting is needed.",
      },
      {
        title: "Dent Repair",
        description:
          "We inspect the shape and position of the dent and check whether the original paint can be preserved.",
      },
      {
        title: "Car Detailing",
        description:
          "Choose interior cleaning, exterior treatment or both based on the upholstery, trim and paint condition.",
      },
      {
        title: "Car Polishing",
        description:
          "We inspect swirl marks and dull patches and select a polishing approach suited to the remaining finish.",
      },
      {
        title: "Car Ceramic Coating",
        description:
          "We assess paint condition and explain which cleaning and correction work is needed before coating.",
      },
      {
        title: "PPF (Paint Protection Film)",
        description:
          "Choose individual panels or wider coverage for areas exposed to road debris, including the bonnet and bumper.",
      },
      {
        title: "Headlights Restoration",
        description:
          "We check whether cloudiness is on the outer lens or inside the lamp before recommending restoration.",
      },
      {
        title: "Bumper Repair",
        description:
          "We inspect cracks, mounting tabs and panel alignment to compare plastic repair with bumper replacement.",
      },
      {
        title: "Frame Straightening",
        description:
          "We measure displaced structural points and assess whether the frame can be restored to manufacturer dimensions.",
      },
      {
        title: "Windshield Repair & Replacement",
        description:
          "We assess the position, size and depth of glass damage and check whether cameras or sensors are fitted.",
      },
      {
        title: "Hail Damage Repair",
        description:
          "We map dents across the roof, bonnet and boot and check which panels can keep their original paint.",
      },
      {
        title: "Paintless Dent Repair",
        description:
          "We assess access behind the dent and the condition of the paint before reshaping the panel.",
      },
      {
        title: "Upholstery Services",
        description:
          "We compare fabric, stitching and padding repair options for worn seats, door inserts and roof linings.",
      },
      {
        title: "Car Tinting",
        description:
          "We review existing glass markings and discuss suitable options for your vehicle before quoting any work.",
      },
      {
        title: "Under Coating",
        description:
          "We inspect the underside for worn protection and identify areas that need cleaning or repair before coating.",
      },
      {
        title: "Rust Proofing",
        description:
          "We check seams, wheel arches and lower panels for corrosion and distinguish surface treatment from metal repairs.",
      },
      {
        title: "Interior Repair",
        description:
          "We inspect broken clips, loose trim and damaged panels and match replacement pieces to the cabin finish.",
      },
      {
        title: "Dashboard Repair",
        description:
          "We assess cracks, lifting surfaces and loose fittings and identify which dashboard sections need replacement.",
      },
      {
        title: "Sand Blasting",
        description:
          "We assess removable metal parts for abrasive cleaning to strip old paint and corrosion before refinishing.",
      },
      {
        title: "Leather Restoration",
        description:
          "We inspect fading, scuffs and cracks to determine which areas need colour restoration or new material.",
      },
      {
        title: "Convertible Roof Repair",
        description:
          "We check roof fabric, seals and the opening mechanism to trace leaks or uneven movement.",
      },
      {
        title: "Sunroof Repair",
        description:
          "We inspect the tracks, drains, seals and motor when the roof sticks or water enters the cabin.",
      },
    ],
  },
  {
    slug: "paint-protection-tinting",
    title: "Paint Protection & Tinting",
    desc: "Compare clear film for stone chips, ceramic coatings for easier cleaning and window films for cabin comfort.",
    jobs: [
      {
        title: "Paint Protection Film",
        description:
          "We compare partial and full panel coverage and check for paint chips that need attention before film application.",
      },
      {
        title: "Ceramic Coating",
        description:
          "We inspect the paint for contamination and light scratches and discuss preparation, finish and aftercare.",
      },
      {
        title: "Paint Polishing",
        description:
          "We assess swirl marks under direct light and explain which imperfections polishing can realistically improve.",
      },
      {
        title: "Window Tinting",
        description:
          "We check the existing glazing and discuss available film options, visibility and any fitting restrictions.",
      },
    ],
  },
  {
    slug: "pre-purchase-inspection",
    title: "Pre-Purchase Inspection",
    desc: "Get a written assessment with photos to help you compare the asking price with likely repair costs.",
    jobs: [
      {
        title: "Multi-point Vehicle Inspection",
        description:
          "We look for visible leaks, uneven tyre wear, signs of prior body repairs and issues with accessible mechanical and electrical components.",
      },
      {
        title: "Written Condition Report",
        description:
          "We summarise the findings by priority so you can weigh likely repair needs against the asking price.",
      },
      {
        title: "Inspection Photos",
        description:
          "We photograph visible defects and note their location so you can match each finding to the report.",
      },
    ],
  },
  {
    slug: "service-contracts",
    title: "Service Contracts",
    desc: "Plan scheduled maintenance at a fixed annual price based on your vehicle and engine size.",
    jobs: [
      {
        title: "Annual Scheduled Maintenance",
        description:
          "We use your mileage and service history to plan visits for the year. Your quote sets out the visit count, parts and labour covered.",
      },
      ...plans.map((plan) => ({
        title: plan.title,
        description: plan.description,
        items: plan.items,
      })),
    ],
  },
];
