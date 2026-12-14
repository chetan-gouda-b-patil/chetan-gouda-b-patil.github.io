const engineeringFlow = {

    ingest: {

        title: "Data Ingestion",

        tools: [
            "Python",
            "AWS S3",
            "AWS Lambda",
            "MySQL",
            "Snowflake"
        ],

        what: `Implemented batch data ingestion,
               source data validation and
               Change Data Capture (CDC).`,

        how: `Validated CSV files using Python,
              uploaded data into AWS S3 and loaded
              data into Snowflake using COPY INTO.
              Implemented a separate MySQL binlog
              collector to capture change events
              and store them in S3 as JSONL files
              with checkpoint tracking.`

    },

    transform: {

        title: "Data Transformation",

        tools: [
            "Python",
            "SQL",
            "PySpark",
            "pandas",
            "AWS Glue",
            "dbt"
        ],

        what: `Implemented data cleansing,
               deduplication, transformation,
               validation and incremental processing.`,

        how: `Used PySpark and AWS Glue to develop
              scalable ETL pipelines. Implemented
              dbt staging and incremental models
              in Snowflake for ELT workflows,
              along with data quality tests.`

    },

    model: {

        title: "Data Modeling",

        tools: [
            "Snowflake",
            "dbt",
            "SQL",
            "Amazon Redshift"
        ],

        what: `Implemented dimensional modeling,
               analytical data marts and
               historical data tracking.`,

        how: `Developed analytical models using
              SQL and dbt. Implemented Slowly
              Changing Dimension Type 2 (SCD Type 2)
              snapshots to maintain historical
              changes and support analytics.`

    },

    serve: {

        title: "Data Serving & Analytics",

        tools: [
            "Snowflake",
            "Amazon Redshift",
            "Amazon Athena",
            "Streamlit",
            "OpenRouter"
        ],

        what: `Enabled analytical querying,
               reporting and AI-powered
               data exploration.`,

        how: `Made transformed data available
              for analytical queries. Implemented
              review classification, vector embeddings,
              Retrieval-Augmented Generation (RAG)
              and guarded Text-to-SQL functionality
              using Snowflake, OpenRouter and Streamlit.`

    }

};


const projectMetrics = {

    scale: {

        title: "Data Scale",

        metrics: [
            ["35.09M", "Source Records"],
            ["2.44 GB", "AWS S3 Raw Data"],
            ["69.46M", "Total Stored Rows"],
            ["7", "Source Datasets"],
            ["21", "Physical Tables"],
            ["10", "Analytics Marts"],
            ["10M", "Order Records"],
            ["23.00M", "Order Item Records"],
            ["300K", "Customer Reviews"],
            ["4", "Physical Table Schemas"]
        ],

        note: "Stored rows include raw, transformed and derived records."

    },

    processing: {

        title: "Processing Performance",

        metrics: [
            ["168K/s", "Recorded COPY Throughput"],
            ["838K/s", "Aggregate CTAS Throughput"],
            ["2.21s", "Recorded COPY Duration"],
            ["371,561", "Records in Recorded COPY"],
            ["0.20s", "Average SELECT Duration"],
            ["0.35s", "Average MERGE Duration"],
            ["43.89s", "Cumulative CTAS Time"],
            ["36.78M", "CTAS Rows Inserted"],
            ["5,108", "MERGE Operations"],
            ["1.57s", "Average CTAS Duration"]
        ],

        note: "Historical query benchmarks. COPY throughput represents one recorded dataset load, not the entire pipeline."

    },

    storage: {

        title: "Storage Optimization",

        metrics: [
            ["79.25%", "RAW Footprint Reduction*"],
            ["4.82:1", "Storage Size Ratio*"],
            ["1.936 GB", "RAW Size Difference*"],
            ["2.443 GB", "S3 Raw Data"],
            ["1.309 GiB", "Total Snowflake Storage"],
            ["0.472 GiB", "RAW Storage"],
            ["0.820 GiB", "MARTS Storage"],
            ["12.40 MiB", "AI Storage"],
            ["4.98 MiB", "Snapshot Storage"]
        ],

        note: "*S3-to-Snowflake RAW footprint comparison, subject to matching dataset scope. Not an isolated compression benchmark."

    },

    transformation: {

        title: "Transformation Performance",

        metrics: [
            ["60.35s", "Complete dbt Build"],
            ["17", "dbt Models"],
            ["17", "Data Quality Tests"],
            ["1", "SCD Type 2 Snapshot"],
            ["20.31s", "Order Items Fact Model"],
            ["13.66s", "Orders Fact Model"],
            ["7.48s", "Restaurant Snapshot"],
            ["5.19s", "Date Dimension"],
            ["4.02s", "Daily City Revenue Mart"],
            ["4.33s", "Restaurant Performance Mart"]
        ],

        note: "Execution durations retrieved from the historical dbt run_results.json artifact."

    },

    compute: {

        title: "Compute Efficiency",

        metrics: [
            ["2.1809", "Total Warehouse Credits"],
            ["1.9767", "Compute Credits"],
            ["0.2043", "Cloud Services Credits"],
            ["90.6%", "Compute Credit Share"],
            ["9.4%", "Cloud Services Share"],
            ["30 Days", "Measurement Period"]
        ],

        note: "Historical Snowflake warehouse consumption. Credits are not equivalent to actual billed cost."

    },

    quality: {

        title: "Quality & Automation",

        metrics: [
            ["35/35", "Successful dbt Nodes"],
            ["17/17", "Data Quality Tests"],
            ["5/5", "Python Unit Tests"],
            ["100%", "dbt Build Success"],
            ["0", "dbt Build Errors"],
            ["0", "dbt Build Warnings"],
            ["5", "Airflow Workflow Tasks"],
            ["4", "CDC Output Files"]
        ],

        note: "Historical validation results covering dbt, Python, Airflow and Change Data Capture."

    },

    ai: {

        title: "Generative AI & Analytics",

        metrics: [
            ["5,050", "Vector Embeddings"],
            ["512", "Embedding Dimensions"],
            ["2.59M", "Vector Components"],
            ["51", "AI-Enriched Reviews"],
            ["100%", "Sample Sentiment Accuracy"],
            ["82%", "Sample Topic Accuracy"],
            ["50", "Evaluation Samples"],
            ["300K", "Source Customer Reviews"]
        ],

        note: "AI evaluation performed using 50 AI-assisted reference labels. Results do not represent the entire review dataset."

    }

};



// Theme: light by default; persist an explicit choice.
const themeButton = document.querySelector("#theme");
function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}
let theme = "light";
try { if (localStorage.getItem("portfolio-theme") === "dark") theme = "dark"; } catch (error) {}
applyTheme(theme);
themeButton.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    applyTheme(theme);
    try { localStorage.setItem("portfolio-theme", theme); } catch (error) {}
});

// Shared accessible dialog for all engineering details.
const dialog = document.querySelector("#detail-dialog");
const body = document.querySelector("#detail-body");
const closeButton = document.querySelector("#close-dialog");
let trigger;
function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}
function openDetails(button, title) {
    trigger = button;
    document.querySelector("#detail-title").textContent = title;
    body.replaceChildren();
    dialog.showModal();
    closeButton.focus();
}
document.querySelectorAll("[data-stage]").forEach(button => {
    button.addEventListener("click", () => {
        const data = engineeringFlow[button.dataset.stage];
        openDetails(button, data.title);
        body.append(element("h3", "Tools & technologies"));
        const tools = element("div", "", "tags");
        data.tools.forEach(tool => tools.append(element("span", tool)));
        body.append(tools, element("h3", "What I did"), element("p", data.what), element("h3", "How I did it"), element("p", data.how));
    });
});
document.querySelectorAll("[data-metric]").forEach(button => {
    button.addEventListener("click", () => {
        const data = projectMetrics[button.dataset.metric];
        openDetails(button, data.title);
        const grid = element("div", "", "detail-grid");
        data.metrics.forEach(([value, label]) => {
            const card = element("div", "", "stat");
            card.append(element("strong", value), element("span", label));
            grid.append(card);
        });
        body.append(grid, element("p", data.note, "note"));
    });
});
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener("close", () => trigger?.focus({preventScroll: true}));

// Professional project performance popup

const pipelineProject = document.querySelector("#pipeline-project");
const pipelineMetrics = document.querySelector("#pipeline-metrics");
const pipelineButton = document.querySelector("#open-pipeline");

if (pipelineProject && pipelineMetrics && pipelineButton) {

    pipelineProject.addEventListener("click", () => {

        dialog.classList.add("pipeline-dialog");

        openDetails(
            pipelineButton,
            "Data Pipeline Automation — Performance Metrics"
        );

        const metrics = pipelineMetrics.cloneNode(true);

        metrics.removeAttribute("id");
        metrics.removeAttribute("hidden");

        body.append(metrics);

    });

}

// Restore original popup size after closing

dialog.addEventListener("close", () => {

    dialog.classList.remove("pipeline-dialog");

});


// System architecture details

const architectureDetails = {

    batch: {

        title: "Batch ELT",

        flow: [
            "CSV",
            "Python validation",
            "AWS S3",
            "Snowflake RAW",
            "dbt staging",
            "Analytics marts"
        ],

        description: `CSV validation, S3 publishing,
                      Snowflake COPY INTO and
                      incremental dbt facts.`,

        additional: `Seven staging models, four dimensions,
                     two facts, four analytics marts and
                     one SCD Type 2 snapshot.`

    },

    review: {

        title: "Review Intelligence",

        flow: [
            "Staged reviews",
            "OpenRouter enrichment / embeddings",
            "Snowflake AI",
            "RAG / guarded Text-to-SQL"
        ],

        description: `Review classification,
                      512-dimensional embeddings,
                      vector retrieval and guarded
                      Text-to-SQL.`

    },

    cdc: {

        title: "Separate CDC",

        flow: [
            "MySQL binlog",
            "Python collector",
            "S3 JSONL + checkpoint"
        ],

        description: `MySQL change events captured using
                      a Python binlog collector and stored
                      in AWS S3 as JSONL files with
                      checkpoint tracking.`

    },

    orchestration: {

        title: "Orchestration",

        flow: [
            "Airflow / Docker",
            "RAW reload",
            "Core dbt build",
            "Enrich + embed",
            "AI mart after enrichment"
        ],

        description: `Airflow DAG, Docker, dbt tests,
                      audit logging, SNS, CloudWatch
                      and GitHub Actions.`

    }

};


// System architecture popup

document.querySelectorAll("[data-architecture]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const data =
                architectureDetails[button.dataset.architecture];

            dialog.classList.add("architecture-dialog");

            openDetails(button, data.title);

            body.append(
                element("h3", "Architecture flow")
            );

            const flow = element(
                "div", "", "architecture-popup-flow"
            );

            data.flow.forEach((item, index) => {

                if (index > 0) {

                    flow.append(
                        element("span", "→", "arrow")
                    );

                }

                flow.append(
                    element("span", item, "node")
                );

            });

            body.append(flow);

            body.append(
                element("h3", "Technical implementation"),
                element("p", data.description)
            );

            if (data.additional) {

                body.append(
                    element("h3", "Dimensional modeling"),
                    element("p", data.additional)
                );

            }

        });

    });


// Restore original popup size

dialog.addEventListener("close", () => {

    dialog.classList.remove("architecture-dialog");

});

// Technical implementation popup

const implementationSources = document.querySelectorAll(
    "#implementation-source details"
);

document.querySelectorAll("[data-implementation]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(
                button.dataset.implementation
            );

            const source = implementationSources[index];

            if (!source) return;

            const title = source.querySelector("summary")
                .textContent.trim();

            dialog.classList.add("implementation-dialog");

            openDetails(button, title);

            // Display source file path

            const filePath = source.querySelector(".note");

            if (filePath) {

                body.append(filePath.cloneNode(true));

            }

            // Display complete source code

            const code = source.querySelector("pre");

            if (code) {

                body.append(code.cloneNode(true));

            }

            // Display GitHub source button

            const sourceLink = source.querySelector("a.button");

            if (sourceLink) {

                body.append(sourceLink.cloneNode(true));

            }

        });

    });


// Restore original popup size after closing

dialog.addEventListener("close", () => {

    dialog.classList.remove("implementation-dialog");

});


// Always scroll to top on page refresh

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {

    // Remove section hash from URL
    if (window.location.hash) {
        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
        );
    }

    // Scroll to the top immediately
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });

});

// Open and download resume simultaneously

document.querySelectorAll(".resume-link").forEach(button => {

    button.addEventListener("click", () => {

        const downloadLink = document.createElement("a");

        downloadLink.href = button.href;
        downloadLink.download = "Chetan_Gouda_B_Patil_Resume.pdf";

        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();

    });

});