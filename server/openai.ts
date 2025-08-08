import OpenAI from "openai";
import type { TravelForm, InsertTask } from "@shared/schema";
import { addDays, subDays, format } from "date-fns";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is required");
}

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY
});

// Pre-defined task templates based on the checklist data
const TASK_TEMPLATES = {
  'pre-departure': [
    {
      title: "Check passport expiration & apply for new passport",
      description: "Apply for a new passport if current one is expiring within the next year. Currently takes 6+ months for SA.",
      estimatedDays: -180, // 6 months before
      priority: 'high',
      serviceType: 'documentation'
    },
    {
      title: "Request official documents/certificates",
      description: "Birth, marriage, death, adoption, divorce certificates. Request unabridged/longform when possible. Currently takes 6+ months for SA.",
      estimatedDays: -180,
      priority: 'high',
      serviceType: 'documentation'
    },
    {
      title: "Get relevant documents copied and certified",
      description: "Check regulations for certification vs authentication. Get originals and copies done. Could take 2+ months if docs need to be sent off.",
      estimatedDays: -150,
      priority: 'high',
      serviceType: 'documentation'
    },
    {
      title: "Book medical if required for VISA",
      description: "Check with immigration agency for medical requirements.",
      estimatedDays: -180,
      priority: 'medium',
      serviceType: 'medical'
    },
    {
      title: "Contact vet & pet transport agencies",
      description: "Arrange vaccines, tests, pet passports, etc. Check requirements of arrival country.",
      estimatedDays: -180,
      priority: 'high',
      serviceType: 'pets'
    },
    {
      title: "Book flights",
      description: "Check with Immigration agency for needed documentation. Ensure cancellation and flexible dates.",
      estimatedDays: -180,
      priority: 'medium',
      serviceType: 'travel'
    },
    {
      title: "Contact shipping companies for quotes",
      description: "Arrange dates and get multiple quotes for household goods shipping.",
      estimatedDays: -180,
      priority: 'medium',
      serviceType: 'shipping'
    },
    {
      title: "Put home up for sale/notify landlord",
      description: "6 months for home sale, 1 month for rental notice. Check rental contract for dates.",
      estimatedDays: -180,
      priority: 'high',
      serviceType: 'property'
    },
    {
      title: "Meet with financial advisor",
      description: "Discuss investments, assets, and financial emigration options.",
      estimatedDays: -90,
      priority: 'medium',
      serviceType: 'financial'
    },
    {
      title: "Arrange for police clearance",
      description: "Get original and certified copies. Required for most visa applications.",
      estimatedDays: -60,
      priority: 'high',
      serviceType: 'documentation'
    },
    {
      title: "Look into travel & health insurance",
      description: "Check arrival country requirements for insurance length and type upon arrival.",
      estimatedDays: -60,
      priority: 'medium',
      serviceType: 'insurance'
    },
    {
      title: "Contact arrival school districts",
      description: "School attendance rules and requirements can vary with districts.",
      estimatedDays: -60,
      priority: 'high',
      serviceType: 'schools'
    },
    {
      title: "Obtain International Drivers License",
      description: "Required for non-english licenses. Check with arrival country requirements.",
      estimatedDays: -30,
      priority: 'medium',
      serviceType: 'documentation'
    },
    {
      title: "Give notice to employer",
      description: "Check contract for required notice terms.",
      estimatedDays: -30,
      priority: 'high',
      serviceType: 'employment'
    },
    {
      title: "Notify bank regarding transfers and status",
      description: "Inform bank of international move and arrange for account management.",
      estimatedDays: -30,
      priority: 'medium',
      serviceType: 'banking'
    }
  ],
  'departure': [
    {
      title: "Confirm flights and connection times",
      description: "Check flights are on time and allow enough time for customs and connections.",
      estimatedDays: -7,
      priority: 'high',
      serviceType: 'travel'
    },
    {
      title: "Activate travel data/e-SIM",
      description: "Ensure mobile connectivity upon arrival.",
      estimatedDays: -7,
      priority: 'medium',
      serviceType: 'communication'
    },
    {
      title: "Confirm temporary accommodation",
      description: "Verify booking details and contact information.",
      estimatedDays: -7,
      priority: 'high',
      serviceType: 'accommodation'
    },
    {
      title: "Pack according to airline regulations",
      description: "Check baggage allowance and pack extra essentials in carry-on.",
      estimatedDays: -3,
      priority: 'high',
      serviceType: 'travel'
    }
  ],
  'arrival': [
    {
      title: "Open local bank account",
      description: "Set up basic banking services - can be upgraded later.",
      estimatedDays: 7,
      priority: 'high',
      serviceType: 'banking'
    },
    {
      title: "Arrange rental car",
      description: "Secure transportation for initial period.",
      estimatedDays: 1,
      priority: 'medium',
      serviceType: 'transportation'
    },
    {
      title: "Set up mobile/cellular service",
      description: "Get local phone service or activate international plan.",
      estimatedDays: 3,
      priority: 'medium',
      serviceType: 'communication'
    },
    {
      title: "Register for healthcare",
      description: "If free healthcare is available, ensure you are registered.",
      estimatedDays: 14,
      priority: 'high',
      serviceType: 'healthcare'
    },
    {
      title: "Change drivers license",
      description: "Convert to local license or take required exams.",
      estimatedDays: 30,
      priority: 'medium',
      serviceType: 'documentation'
    },
    {
      title: "Check in at children's school",
      description: "Confirm registration and enrollment if applicable.",
      estimatedDays: 7,
      priority: 'high',
      serviceType: 'schools'
    }
  ]
};

export async function generateRelocationChecklist(travelForm: TravelForm): Promise<Omit<InsertTask, 'travelFormId'>[]> {
  // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
  try {
    const prompt = `Generate a personalized relocation checklist based on these details:
    - Origin: ${travelForm.originCountry}
    - Destination: ${travelForm.destinationCountry}
    - Departure Date: ${travelForm.departureDate}
    - Adults: ${travelForm.adults}
    - Children: ${travelForm.children}
    - Has Pets: ${travelForm.hasPets}
    - Services Needed: ${travelForm.selectedServices?.join(', ')}
    - Purpose: ${travelForm.purposeOfTravel}

    Generate additional country-specific tasks and customize the standard checklist. 
    Return as JSON array with objects containing: title, description, category, priority, serviceType, estimatedDays.
    Categories should be: pre-departure, departure, arrival.
    Priority should be: high, medium, low.
    EstimatedDays should be negative for before departure, positive for after arrival.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a relocation specialist. Generate practical, actionable checklist items based on user requirements. Always respond with valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    let aiTasks = [];
    try {
      const result = JSON.parse(response.choices[0].message.content || '{"tasks": []}');
      aiTasks = result.tasks || [];
    } catch (parseError) {
      console.warn("Failed to parse AI response, using standard templates");
    }

    // Combine template tasks with AI-generated ones
    const allTasks: Omit<InsertTask, 'travelFormId'>[] = [];
    
    // Add template tasks based on selected services and requirements
    Object.entries(TASK_TEMPLATES).forEach(([category, tasks]) => {
      tasks.forEach(task => {
        let shouldInclude = true;
        
        // Filter tasks based on user selections
        if (task.serviceType === 'pets' && !travelForm.hasPets) {
          shouldInclude = false;
        }
        if (task.serviceType === 'schools' && (travelForm.children || 0) === 0) {
          shouldInclude = false;
        }
        if (task.serviceType && travelForm.selectedServices && 
            !travelForm.selectedServices.some(service => 
              service.toLowerCase().includes(task.serviceType!.toLowerCase())
            )) {
          // Skip if specific service not requested (except for essential tasks)
          if (!['documentation', 'travel'].includes(task.serviceType)) {
            shouldInclude = false;
          }
        }

        if (shouldInclude && travelForm.departureDate) {
          const dueDate = task.estimatedDays < 0 
            ? subDays(new Date(travelForm.departureDate), Math.abs(task.estimatedDays))
            : addDays(new Date(travelForm.departureDate), task.estimatedDays);

          allTasks.push({
            ...task,
            category: category as 'pre-departure' | 'departure' | 'arrival',
            dueDate,
            isCompleted: false,
          });
        }
      });
    });

    // Add AI-generated tasks
    aiTasks.forEach((aiTask: any) => {
      if (aiTask.title && aiTask.category && travelForm.departureDate) {
        const dueDate = aiTask.estimatedDays < 0 
          ? subDays(new Date(travelForm.departureDate), Math.abs(aiTask.estimatedDays))
          : addDays(new Date(travelForm.departureDate), aiTask.estimatedDays);

        allTasks.push({
          title: aiTask.title,
          description: aiTask.description || '',
          category: aiTask.category,
          priority: aiTask.priority || 'medium',
          serviceType: aiTask.serviceType,
          estimatedDays: aiTask.estimatedDays,
          dueDate,
          isCompleted: false,
        });
      }
    });

    return allTasks;
  } catch (error) {
    console.error("Error generating checklist:", error);
    // Fallback to template tasks only
    const fallbackTasks: Omit<InsertTask, 'travelFormId'>[] = [];
    
    Object.entries(TASK_TEMPLATES).forEach(([category, tasks]) => {
      tasks.forEach(task => {
        if (travelForm.departureDate) {
          const dueDate = task.estimatedDays < 0 
            ? subDays(new Date(travelForm.departureDate), Math.abs(task.estimatedDays))
            : addDays(new Date(travelForm.departureDate), task.estimatedDays);

          fallbackTasks.push({
            ...task,
            category: category as 'pre-departure' | 'departure' | 'arrival',
            dueDate,
            isCompleted: false,
          });
        }
      });
    });

    return fallbackTasks;
  }
}

export async function generateAIResponse(message: string, context?: any): Promise<string> {
  try {
    // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a helpful relocation assistant. Provide practical, accurate information about international moving, visa requirements, and settling in new countries. Always be helpful and informative."
        },
        {
          role: "user",
          content: context ? `Context: ${JSON.stringify(context)}\n\nQuestion: ${message}` : message
        }
      ],
      max_tokens: 500,
    });

    return response.choices[0].message.content || "I apologize, but I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
}
