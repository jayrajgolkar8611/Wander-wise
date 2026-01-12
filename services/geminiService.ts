

import { GoogleGenAI, Type } from "@google/genai";
import type { TripDetails, Itinerary, Storybook } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// A predefined "database" of food images to replace on-the-fly generation.
const foodImageDatabase: { [key: string]: string } = {
    'Vada Pav': 'data:image/jpeg;base64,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',
    'Pav Bhaji': 'https://www.vegrecipesofindia.com/wp-content/uploads/2021/10/pav-bhaji-recipe-1.jpg',
    'Bombil Fry': 'https://www.archanaskitchen.com/images/archanaskitchen/1-Author/Kalyani__sweetspicy/Bombil_Fry_Recipe_Crispy_Bombay_Duck_Fry.jpg',
    'Misal Pav': 'https://www.cookwithmanali.com/wp-content/uploads/2015/11/Kolhapuri-Misal-Pav-500x500.jpg',
    'Bhakarwadi': 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/01/bakarwadi-recipe.jpg',
    'Sabudana Khichdi': 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/09/sabudana-khichdi-recipe.jpg',
    'Naan Qalia': 'https://i.ytimg.com/vi/i7N8ih_m-18/maxresdefault.jpg',
    'Puran Poli': 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/puran-poli-recipe.jpg',
    'Solkadhi': 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/sol-kadhi-recipe.jpg',
    'Konkani seafood curry': 'https://www.archanaskitchen.com/images/archanaskitchen/1-Author/shaheen_ali/Goan_Prawn_Curry_Recipe_with_Coconut.jpg',
    'Malvani Fish Curry': 'https://www.whiskaffair.com/wp-content/uploads/2020/07/Malvani-Fish-Curry-2-3.jpg',
    'Kombdi Vade': 'https://static.toiimg.com/thumb/63445862.cms?width=1200&height=900',
    'default': 'https://via.placeholder.com/400?text=Delicious+Food'
};

export const generateItinerary = async (details: TripDetails): Promise<Itinerary> => {
    // Schema for the text model, which should only return text data.
    const textModelSchema = {
        type: Type.OBJECT,
        properties: {
            tripTitle: {
                type: Type.STRING,
                description: "A creative and exciting title for the trip. For example, 'An Unforgettable 7-Day Journey Through Maharashtra'."
            },
            bestTimeToVisit: {
                type: Type.STRING,
                description: "A brief summary of the best season to visit the destination, considering the user's interests. For example, 'The ideal time to visit is during the post-monsoon season (October to February) for pleasant weather and lush landscapes.'."
            },
            climate: {
                type: Type.STRING,
                description: "A brief summary of the region's general climate. For example, 'The Konkan coast has a tropical climate, hot and humid, with heavy monsoon rains from June to September.'"
            },
            days: {
                type: Type.ARRAY,
                description: "An array of objects, where each object represents one day of the trip.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        day: { type: Type.INTEGER, description: "The day number, starting from 1." },
                        title: { type: Type.STRING, description: "A short, catchy title for the day's theme. e.g., 'Mumbai's Coastal Charms'." },
                        dayImage: { type: Type.STRING, description: "A publicly accessible URL for a high-quality image representing the main attraction of the day. For example, an image of Marine Drive for a day in Mumbai." },
                        coords: {
                            type: Type.OBJECT,
                            description: "The geographic latitude and longitude of the day's main location/attraction.",
                            properties: {
                                lat: { type: Type.NUMBER, description: "Latitude of the location." },
                                lng: { type: Type.NUMBER, description: "Longitude of the location." }
                            },
                            required: ["lat", "lng"]
                        },
                        activities: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    time: { type: Type.STRING, description: "Suggested time for the activity, e.g., '9:00 AM' or 'Afternoon'." },
                                    description: { type: Type.STRING, description: "A detailed description of the activity." },
                                    location: { type: Type.STRING, description: "The specific location or address of the activity, if applicable." }
                                },
                                required: ["time", "description"]
                            }
                        },
                        foodSuggestion: {
                            type: Type.OBJECT,
                            description: "A suggestion for a local dish. Only provide the name and description.",
                            properties: {
                                name: { type: Type.STRING, description: "Name of the food, e.g., 'Vada Pav'." },
                                description: { type: Type.STRING, description: "A short, enticing description of the food." }
                            },
                            required: ["name", "description"]
                        },
                        nearbySuggestion: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING, description: "Name of the suggested place." },
                                description: { type: Type.STRING, description: "A short description of why it's a must-visit." }
                            }
                        }
                    },
                    required: ["day", "title", "dayImage", "coords", "activities", "foodSuggestion"]
                }
            }
        },
        required: ["tripTitle", "days", "bestTimeToVisit", "climate"]
    };

    const researchDataForMaharashtra = `
        Here is some expert research on key destinations in Maharashtra. Use this as a primary source of information to create a high-quality, accurate, and appealing itinerary.

        ### 1. Mumbai – The City of Dreams
        *   **Region**: Western Maharashtra / Konkan Coast
        *   **Best Time to Visit**: November to February
        *   **Climate**: Tropical, hot and humid year-round. Heavy monsoon rains from June to September.
        *   **Vibe**: Modern Cities, Crowded Places
        *   **Key Attractions**: Gateway of India (Lat: 18.9220, Lng: 72.8347), Marine Drive, Chhatrapati Shivaji Maharaj Terminus, Elephanta Caves.
        *   **Local Cuisine**: Vada Pav, Pav Bhaji, Bombil Fry.

        ### 2. Pune – The Cultural Capital
        *   **Region**: Western Maharashtra
        *   **Best Time to Visit**: September to February
        *   **Climate**: Hot semi-arid climate with three seasons: summer, monsoon, and winter. Pleasant and temperate for most of the year.
        *   **Vibe**: Historical Sites, Modern Cities
        *   **Key Attractions**: Shaniwar Wada (Lat: 18.5196, Lng: 73.8554), Aga Khan Palace, Osho Ashram, Pataleshwar Cave Temple.
        *   **Local Cuisine**: Misal Pav, Bhakarwadi, Sabudana Khichdi.

        ### 3. Aurangabad – The Heritage Hub
        *   **Region**: Marathwada
        *   **Best Time to Visit**: October to March
        *   **Climate**: Semi-arid. Winters are mild and pleasant. Summers are hot and dry.
        *   **Vibe**: Historical Sites, Religious Places
        *   **Key Attractions**: Ajanta Caves, Ellora Caves (Lat: 20.0259, Lng: 75.1773), Bibi Ka Maqbara, Daulatabad Fort.
        *   **Local Cuisine**: Naan Qalia, Puran Poli.
    
        ### 4. Ratnagiri – The Jewel of Konkan
        *   **Region**: Konkan Coast
        *   **Best Time to Visit**: October to March
        *   **Climate**: Warm and humid. Experiences heavy rainfall during the monsoon season (June-September).
        *   **Vibe**: Beach's and Tropical Regions, Natural Beauty, Peaceful and calm places
        *   **Key Attractions**: Ganpatipule Beach (Lat: 17.1475, Lng: 73.2682), Ratnadurg Fort, Thibaw Palace, Jaigad Lighthouse.
        *   **Local Cuisine**: Solkadhi, Konkani seafood curry.

        ### 5. Tarkarli/Malvan – The Coastal Paradise
        *   **Region**: Konkan Coast (Sindhudurg)
        *   **Best Time to Visit**: October to March
        *   **Climate**: Tropical, with pleasant winters and hot, humid summers. Heavy monsoon rains.
        *   **Vibe**: Beach's and Tropical Regions, Peaceful and calm places, Historical Sites
        *   **Key Attractions**: Tarkarli Beach (Lat: 16.0354, Lng: 73.4862), Sindhudurg Fort, Rock Garden, Malvan Marine Sanctuary (for Scuba & Snorkeling).
        *   **Local Cuisine**: Malvani Fish Curry, Kombdi Vade.

        ### 6. Nashik – The Wine Capital
        *   **Region**: Northern Maharashtra
        *   **Best Time to Visit**: September to March
        *   **Climate**: Hot semi-arid. Winters are mild. Summers are hot. Monsoons are significant.
        *   **Vibe**: Religious Places, Natural Beauty, Peaceful and calm places
        *   **Key Attractions**: Sula Vineyards (Lat: 19.9969, Lng: 73.7259), Trimbakeshwar Shiva Temple, Panchavati, Dudhsagar Falls.
        *   **Local Cuisine**: Misal Pav.
    `;
    
    const prompt = `
        You are a world-class travel planner AI named "Wander Wise". Your goal is to create a detailed, exciting, and practical travel itinerary for a trip in Maharashtra, India.

        **CRITICAL INSTRUCTION: You MUST create a personalized itinerary that strictly adheres to the user's preferences. Use the Vibe and Interest information to select the most appropriate cities from the research data.** For example, if the user wants "Beach's and Tropical Regions" and "Peaceful and calm places", you MUST prioritize locations from the Konkan Coast like Ratnagiri or Tarkarli. Do not suggest Mumbai for a user who wants peace. If a user likes "Historical Sites", focus on places like Aurangabad or Pune.

        **CONTEXT: MAHARASHTRA TRAVEL GUIDE**
        ${researchDataForMaharashtra}

        **USER REQUEST**
        A user wants to plan a trip with the following details:
        - Destination State: ${details.destination}
        - Duration: ${details.duration}
        - Interests and Vibe: ${details.interests}

        **INSTRUCTIONS**
        Generate a personalized itinerary based on the user's preferences and the provided research data.
        
        First, you MUST provide a single, consolidated **bestTimeToVisit** summary for the entire trip.
        Next, you MUST provide a single, consolidated **climate** summary for the region(s) visited.
        
        Then, for each day, you MUST provide:
        1.  **dayImage**: A URL to a beautiful, high-quality photograph of the main location.
        2.  **coords**: The latitude and longitude for the day's main location. Use the coordinates provided in the research data for the main attraction you select for the day.
        3.  **foodSuggestion**: Suggest one famous local dish. Provide ONLY its name and a brief description. DO NOT provide an imageUrl.
        4.  **activities**: A logical sequence of activities for the day.
        5.  **nearbySuggestion**: Suggest one nearby "must-visit" place.

        Provide the output in the requested JSON format, adhering strictly to the provided schema. Do not include a bestTimeToVisit or climate field inside each day's plan.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: textModelSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const itineraryResult: Itinerary = JSON.parse(jsonText);

        // Assign images for each food suggestion from the predefined database.
        for (const day of itineraryResult.days) {
            if (day.foodSuggestion && day.foodSuggestion.name) {
                const foodName = day.foodSuggestion.name;
                // Find a matching key in the database, case-insensitive, to get the correct image URL.
                const dbKey = Object.keys(foodImageDatabase).find(key => 
                    foodName.toLowerCase().includes(key.toLowerCase())
                );
                day.foodSuggestion.imageUrl = dbKey ? foodImageDatabase[dbKey] : foodImageDatabase['default'];
            } else if (day.foodSuggestion) {
                // If there's a suggestion object but no name, use a default placeholder.
                day.foodSuggestion.imageUrl = foodImageDatabase['default'];
            }
        }
        
        return itineraryResult;
        
    } catch (error) {
        console.error("Error generating itinerary:", error);
        throw new Error("Failed to communicate with the AI planner. The itinerary could not be generated.");
    }
};

export const generateStory = async (poiName: string, storyType: string): Promise<string> => {
    const prompt = `
        You are a master storyteller and travel guide.
        Generate a short, immersive story for a tourist visiting a famous landmark.
        The story should be engaging, about 1 minute long (approximately 150 words), and suitable for an audio guide.

        Landmark: ${poiName}
        Story Theme: ${storyType}

        Craft a compelling narrative. Do not include any introductory or concluding phrases like "Here is the story:" or "I hope you enjoyed this tale.". Just provide the story itself.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        
        return response.text.trim();


    } catch (error) {
        console.error(`Error generating story for ${poiName}:`, error);
        throw new Error(`Failed to generate a ${storyType} story. Please try again.`);
    }
};

// NEW: Function to generate a storybook
export const generateStorybook = async (itinerary: Itinerary, tripDetails: TripDetails): Promise<Storybook> => {
    const storybookSchema = {
        type: Type.OBJECT,
        properties: {
            title: {
                type: Type.STRING,
                description: "A beautiful, evocative title for the storybook, based on the original trip title."
            },
            coverImage: {
                type: Type.STRING,
                description: "The URL of the image from the first day of the itinerary to be used as the cover."
            },
            pages: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        day: { type: Type.INTEGER },
                        title: { type: Type.STRING },
                        narrative: {
                            type: Type.STRING,
                            description: "A short, emotional, diary-style story (2-3 paragraphs) summarizing the day's events. The tone should be engaging, poetic, and reflective. It must be personalized based on the user's interests."
                        },
                        image: { type: Type.STRING, description: "The URL of the image for that specific day." }
                    },
                    required: ["day", "title", "narrative", "image"]
                }
            }
        },
        required: ["title", "coverImage", "pages"]
    };

    const prompt = `
        You are an AI-powered storyteller named "Wander Wise". Your task is to transform a travel itinerary into a beautiful, personalized digital storybook.

        **USER'S PREFERENCES**
        - Main Interest: ${tripDetails.interests}

        **TRIP ITINERARY**
        \`\`\`json
        ${JSON.stringify(itinerary, null, 2)}
        \`\`\`

        **INSTRUCTIONS**
        1.  Create an evocative **title** for the storybook based on the itinerary's trip title.
        2.  Use the image from Day 1 as the **coverImage**.
        3.  For each day in the itinerary, write a **narrative**. This narrative should be:
            -   **Emotional and Reflective:** Write it like a personal travel diary entry.
            -   **Personalized:** Emphasize aspects that align with the user's stated interests. For example, if they like history, focus on the historical significance of the places. If they are a foodie, highlight the culinary experiences.
            -   **Summarizing:** Weave the day's title and key activities into a flowing story.
            -   **Concise:** Keep it to 2-3 paragraphs per day.
        4.  For each page, include the day number, the day's original title, the newly generated narrative, and the day's original image URL.
        5.  Structure the final output in the requested JSON format, strictly following the schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: storybookSchema,
            },
        });
   const jsonText = response.text.trim();
const storybook = JSON.parse(jsonText) as Storybook;
storybook.coverImage = "https://media.istockphoto.com/id/1483218178/photo/happy-smiling-couple-with-kids-taking-selfie-on-mobile-phone-during-summer-camp-picnic-in.jpg?s=612x612&w=0&k=20&c=7wCT0secmlK3Q7cK6NeH1fLc9phvD0GBNJYGdGVnric=";
if (storybook.pages && storybook.pages.length > 0) {
  storybook.pages[0].image = "https://media.istockphoto.com/id/1483218178/photo/happy-smiling-couple-with-kids-taking-selfie-on-mobile-phone-during-summer-camp-picnic-in.jpg?s=612x612&w=0&k=20&c=7wCT0secmlK3Q7cK6NeH1fLc9phvD0GBNJYGdGVnric=";
}
return storybook;
    } catch (error) {
        console.error("Error generating storybook:", error);
        throw new Error("Failed to create your trip storybook. The AI storyteller might be busy dreaming up other adventures.");
    }
};