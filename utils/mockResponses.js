// Mock legal responses by category for simulating AI responses

export const MOCK_RESPONSES = {
  vehicle: [
    {
      response: "According to Section 178A of the Nepal Vehicle and Transportation Act, driving without a valid license can result in a fine of up to NPR 10,000 and potential imprisonment of up to 3 months for repeated offenses.",
      reference: "Section 178A"
    },
    {
      response: "The Nepal Traffic Rules Section 45B states that exceeding speed limits in urban areas can lead to license suspension for up to 3 months and a fine determined by the severity of the violation.",
      reference: "Section 45B"
    },
    {
      response: "As per the Motor Vehicle Act of Nepal, Section 89, vehicle registration must be renewed annually with the Transport Management Office. Failure to renew can result in fines of NPR 1,500-5,000.",
      reference: "Section 89"
    },
    {
      response: "According to the Motor Vehicles and Transport Management Act Section 163, vehicles involved in accidents must be inspected before repairs can be made. This is to preserve evidence for potential legal proceedings.",
      reference: "Section 163"
    },
    {
      response: "The Highway Code of Nepal, Section 27, mandates that all drivers must carry their license, registration certificate, and insurance documents at all times while operating a vehicle.",
      reference: "Section 27"
    }
  ],
  land: [
    {
      response: "The Land Act of Nepal, Section 25A, specifies that all land transactions must be registered with the Land Revenue Office within 35 days. Failing this timeline may result in additional fees and legal complications.",
      reference: "Section 25A"
    },
    {
      response: "According to Section 168 of the Land Ownership Act, boundary disputes must first attempt resolution through local Ward offices before court proceedings can be initiated.",
      reference: "Section 168"
    },
    {
      response: "The Land Reform Act Section 42 prohibits fragmentation of agricultural land below 0.5 hectares in mountain regions and 0.25 hectares in the Terai region to prevent land degradation.",
      reference: "Section 42"
    },
    {
      response: "As per the Land Administration Act Section 94, non-resident Nepali citizens have restricted rights to purchase certain types of land, particularly in sensitive border areas.",
      reference: "Section 94"
    },
    {
      response: "The Land Revenue Act Section 56 states that property tax must be paid annually to the local municipality. Failure to pay can result in fines up to 25% of the owed amount per year.",
      reference: "Section 56"
    }
  ],
  women: [
    {
      response: "The Domestic Violence Act of Nepal, Section 13, provides for immediate protective orders for victims of domestic abuse. These can be requested from the nearest police station or directly from the court.",
      reference: "Section 13"
    },
    {
      response: "According to Gender Equality Act Section 9B, discrimination in workplace compensation based on gender is punishable with fines up to NPR 100,000 and potential business license suspension.",
      reference: "Section 9B"
    },
    {
      response: "The Legal Aid Act of Nepal Section 7 provides free legal representation for women in cases of gender-based violence, regardless of their financial status.",
      reference: "Section 7"
    },
    {
      response: "Nepal's Constitution Article 38 specifically guarantees rights to women, including equal lineage rights, safe motherhood, and protection against all forms of exploitation.",
      reference: "Article 38"
    },
    {
      response: "The Sexual Harassment at Workplace Prevention Act, Section 17, requires all organizations with more than 25 employees to establish complaint mechanisms for reporting harassment.",
      reference: "Section 17"
    }
  ],
  theft: [
    {
      response: "According to Nepal's Criminal Code Section 243, theft is classified based on value of stolen property, with penalties ranging from 3 months to 7 years imprisonment depending on severity.",
      reference: "Section 243"
    },
    {
      response: "The Criminal Code Section 248 defines 'robbery' as theft involving force or threat, which carries enhanced penalties of 5-10 years imprisonment and fines.",
      reference: "Section 248"
    },
    {
      response: "Under Section 251 of the Criminal Code, receiving or concealing stolen property knowingly is punishable with up to half the penalty for the original theft.",
      reference: "Section 251"
    },
    {
      response: "The Victim Protection Act Section 17 entitles victims of theft to compensation if the perpetrator is convicted. Claims must be filed within 6 months of conviction.",
      reference: "Section 17"
    },
    {
      response: "As per Criminal Procedure Section 132, theft victims must file an official police report (FIR) within 24 hours of discovering the theft for optimal investigation outcomes.",
      reference: "Section 132"
    }
  ],
  cybercrime: [
    {
      response: "The Electronic Transaction Act Section 47 criminalizes unauthorized access to computer systems with penalties up to 3 years imprisonment and fines up to NPR 300,000.",
      reference: "Section 47"
    },
    {
      response: "Under the Cybercrime Act Section 23, online harassment and cyberbullying are punishable with 1-3 years imprisonment and fines determined by the severity of the offense.",
      reference: "Section 23"
    },
    {
      response: "The Digital Nepal Framework Section 66 mandates that online businesses must implement reasonable security measures to protect customer data or face liability for breaches.",
      reference: "Section 66"
    },
    {
      response: "According to IT Security Act Section 39, publishing false or misleading information online that causes public harm can result in penalties up to 5 years imprisonment.",
      reference: "Section 39"
    },
    {
      response: "The Electronic Commerce Act Section 28 requires businesses to clearly disclose their terms of service and privacy policies to customers in an accessible format.",
      reference: "Section 28"
    }
  ],
  family: [
    {
      response: "The Marriage Registration Act Section 4 stipulates the minimum legal age for marriage as 20 years for both men and women. Marriages below this age are voidable.",
      reference: "Section 4"
    },
    {
      response: "According to the Civil Code Chapter 3 Section 115, divorce can be granted on grounds of cruelty, adultery, separate living for 3+ consecutive years, or serious mental illness.",
      reference: "Section 115"
    },
    {
      response: "The Children's Act Section 32 states that in divorce proceedings, child custody decisions must prioritize the best interests of the child, considering their age and preferences.",
      reference: "Section 32"
    },
    {
      response: "Under the Civil Code Section 205, adopted children have equal inheritance rights as biological children once the adoption is legally formalized.",
      reference: "Section 205"
    },
    {
      response: "The Muluki Ain Section 178 requires parents to provide financial support for children until they reach 18 years of age or become self-supporting, whichever comes later.",
      reference: "Section 178"
    }
  ],
};

// Function to get a random response for a category
export const getRandomResponse = (categoryId) => {
  const responses = MOCK_RESPONSES[categoryId] || [];
  
  if (responses.length === 0) {
    return {
      response: "I don't have specific legal information for this category yet. Consider consulting with a legal professional for advice on this matter.",
      reference: null
    };
  }
  
  return responses[Math.floor(Math.random() * responses.length)];
};

// Function to get all responses for a category
export const getCategoryResponses = (categoryId) => {
  return MOCK_RESPONSES[categoryId] || [];
}; 