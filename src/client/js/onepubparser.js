const LOCAL_API_URL = "../xml/orcid.xml";

async function fetchAndRenderOrcidWorks() {
    try {
        const response = await fetch(LOCAL_API_URL);
        if (!response.ok) throw new Error("Local file load failed");

        const xmlText = await response.text();

        //1. Initialise browser's xml parser
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");

        //2. Get all <work> elements and html target id
        const works = xmlDoc.getElementsByTagNameNS("*", "work-summary");
        const container = document.getElementById("pubs-container");

        if (works.length === 0) {
            container.innerHTML = "<p>No publications found.</p>";
            return;
        }

        container.innerHTML = ""; // Clear any existing content (loading message)
        
        //3. Loop through each <work> element and extract relevant data
        for (let work of works) {
            const title = work.getElementsByTagNameNS("*", "title")[0]?.textContent || "No Title";
            const subtitle = work.getElementsByTagNameNS("*", "subtitle")[0]?.textContent || "";
            const journal = work.getElementsByTagNameNS("*", "journal-title")[0]?.textContent || "Unknown Journal";
            
            // Publication date extraction
            const year = work.getElementsByTagNameNS("*", "publication-date")[0]?.getElementsByTagNameNS("*", "year")[0]?.textContent || "No Year";

            // DOI extraction
            const externalIds = work.getElementsByTagNameNS("*", "external-ids")[0];
            let doi = "No DOI";

            if (externalIds) {
                const doiElement = Array.from(externalIds.getElementsByTagNameNS("*", "external-id"))
                    .find(id => id.getElementsByTagNameNS("*", "external-id-type")[0]?.textContent === "doi");
                
                if (doiElement) {
                    doi = doiElement.getElementsByTagNameNS("*", "external-id-value")[0]?.textContent || "No DOI";
                }
            }

            //4. Build HTML for each publication, dynamically
            const workElement = document.createElement("div");
            workElement.classList.add("publication");
            workElement.innerHTML = `
                <h5>${title}</h5>
                ${subtitle ? `<small>${subtitle}</small>` : ""}
                <p><em>${journal}</em></p>
                <p>${year}</p>
                <p>DOI: ${doi}</p>
                </hr>
            `;

            container.appendChild(workElement);

            break; /*loops once for summary, read more to go to full pub list*/
        }
    } catch (error) {
        console.error("Failed to load ORCiD data:", error);
        document.getElementById("pubs-container").innerHTML = 
        "<p>Failed to load publications. Please try again later.</p>";
    }
}

// Call the function to fetch and render publications on page load
document.addEventListener("DOMContentLoaded", fetchAndRenderOrcidWorks);