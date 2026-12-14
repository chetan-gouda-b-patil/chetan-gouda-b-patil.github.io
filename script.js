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
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    themeButton.title = themeButton.getAttribute("aria-label");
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
    if (!dialog.open) trigger = button;
    document.querySelector("#detail-title").textContent = title;
    body.replaceChildren();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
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

                const diagram=element('div','','code-flow');
                lanes.implementation[index][1].split(' → ').forEach((part,i)=>{if(i)diagram.append(element('span','→','arrow'));diagram.append(element('span',part,'node'));});
                body.append(diagram);
                const copy=element('button','Copy code','copy-code');copy.type='button';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(code.textContent);copy.textContent='Copied';}catch{copy.textContent='Select code to copy';}});body.append(copy);
                const preview=code.cloneNode(true);const raw=preview.textContent;const target=preview.querySelector('code');if(target){target.replaceChildren();raw.split('\n').forEach((line,i)=>{const row=element('span','','code-line');const num=element('span',String(i+1),'line-number');num.setAttribute('aria-hidden','true');row.append(num);const tokens=line.split(/(\b(?:SELECT|FROM|WHERE|JOIN|AS|AND|OR|WITH|CASE|WHEN|THEN|END|def|return|if|else|import|for|in|raise|True|False)\b)/gi);tokens.forEach((token,k)=>row.append(k%2?element('span',token,'code-keyword'):document.createTextNode(token)));target.append(row);});}body.append(preview);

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
// Overview diagrams and drill-down navigation.
const overviewTitles = {architecture:'System architecture',dataset:'Dataset distribution',performance:'Engineering performance & scale',implementation:'Technical implementation',decisions:'Engineering decisions & limitations'};
const back = document.querySelector('#overview-back');
let activeOverview = null;
const lanes = {
 architecture:[['Batch ELT','CSV → Python validation → AWS S3 → Snowflake RAW → dbt staging → dimensions / facts / marts'],['Review intelligence','Staged reviews → OpenRouter enrichment & embeddings → Snowflake AI → RAG / guarded Text-to-SQL'],['Separate CDC demonstration','MySQL binlog → Python collector → S3 JSONL + checkpoint'],['Orchestration','Airflow / Docker → RAW reload → core dbt build → enrich + embed → AI mart']],
 implementation:[['Incremental fact','Source changes → incremental SQL → fact model'],['SCD Type 2','Restaurant changes → dbt snapshot → history'],['Airflow','Task dependencies → ordered execution'],['SQL guard','Generated SQL → guard → reader role']],
 decisions:[['Efficiency','Incremental processing → reduced reprocessing'],['Safety','SQL guard + reader role → restricted access'],['Evidence','Historical tests → sample-based AI evaluation'],['Scope','Portfolio demonstration → production guarantees not established']]
};
function overviewVisual(key){
 const figure=element('figure','','overview-visual');
 if(key==='dataset'){
  const values=[22998179,10000000,1179936,371561,300000,148541,100000], names=['Order items','Orders','Menu','Food','Reviews','Restaurants','Users'];
  const colors=['#08786d','#3975a8','#b87928','#875ba8','#b64d65','#627a42','#74869a'];
  let start=0; const stops=values.map((v,i)=>{const end=start+v/35098217*100;const stop=`${colors[i]} ${start}% ${end}%`;start=end;return stop;});
  const pie=element('div','','dataset-pie');pie.style.background=`conic-gradient(${stops.join(',')})`;pie.setAttribute('aria-hidden','true');figure.append(pie);
  const legend=element('div','','dataset-legend');names.forEach((n,i)=>{const row=element('div','');const dot=element('i','');dot.style.background=colors[i];row.append(dot,element('span',`${n} · ${(values[i]/35098217*100).toFixed(2)}%`));legend.append(row);});figure.append(legend);
 }else if(key==='performance'){
  const grid=element('div','','detail-grid');[['35.09M','Source rows'],['60.35s','Historical dbt build'],['35/35','Successful dbt nodes'],['2.1809','Historical warehouse credits']].forEach(([v,l])=>{const card=element('div','','stat');card.append(element('strong',v),element('span',l));grid.append(card);});figure.append(grid);
 }else{
  lanes[key].forEach(([title,flow])=>{const lane=element('div','','overview-lane');lane.append(element('h4',title));const nodes=element('div','','overview-nodes');flow.split(' → ').forEach((n,i)=>{if(i)nodes.append(element('span','→','arrow'));nodes.append(element('span',n,'node'));});lane.append(nodes);figure.append(lane);});
 }
 figure.append(element('figcaption',key==='architecture'?'Explanatory architecture; CDC is a separate demonstration.':'Overview based on existing portfolio evidence.','note'));return figure;
}
function showOverview(key,button){
 activeOverview=key;openDetails(button,overviewTitles[key]);dialog.classList.add('overview-dialog');back.hidden=true;
 if(key!=='implementation') body.append(overviewVisual(key));const source=document.querySelector('#overview-'+key);const content=source.firstElementChild.cloneNode(true);body.append(content);if(key==='dataset')body.append(source.lastElementChild.cloneNode(true));
 // Original hidden buttons retain their existing detail handlers.
 content.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const attr=['architecture','metric','implementation'].find(a=>b.hasAttribute('data-'+a));if(!attr)return;source.querySelector(`[data-${attr}="${b.getAttribute('data-'+attr)}"]`).click();back.hidden=false;}));
}
document.querySelectorAll('[data-overview]').forEach(b=>b.addEventListener('click',()=>showOverview(b.dataset.overview,b)));
back.addEventListener('click',()=>{dialog.classList.remove('architecture-dialog','implementation-dialog');showOverview(activeOverview,trigger);});
dialog.addEventListener('close',()=>{activeOverview=null;back.hidden=true;dialog.classList.remove('overview-dialog');});
const navToggle=document.querySelector('#nav-toggle'), mainNav=document.querySelector('#main-nav');
function closeNav(){navToggle.setAttribute('aria-expanded','false');mainNav.classList.remove('nav-open');}
navToggle.addEventListener('click',()=>{const open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));mainNav.classList.toggle('nav-open',open);});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
const header=document.querySelector('header');if('ResizeObserver' in window)new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',`${header.offsetHeight+12}px`)).observe(header);
// Active navigation and keyboard dismissal.
const navLinks=[...mainNav.querySelectorAll('a')];
function highlightSection(){let current=null;for(const link of navLinks){const section=document.querySelector(link.hash);if(section&&section.getBoundingClientRect().top<=header.offsetHeight+45)current=link;}navLinks.forEach(link=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
window.addEventListener('scroll',highlightSection,{passive:true});highlightSection();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mainNav.classList.contains('nav-open')){closeNav();navToggle.focus();}});
// Connected, scalable architecture diagram with optional zoom.
const originalOverviewVisual=overviewVisual;
overviewVisual=function(key){if(key!=='architecture')return originalOverviewVisual(key);const figure=element('figure','','overview-visual');const wrap=element('div','','diagram-scroll');wrap.tabIndex=0;wrap.setAttribute('aria-label','Scrollable architecture diagram');const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 760 550');svg.setAttribute('class','overview-svg');svg.setAttribute('role','img');svg.setAttribute('aria-label','Batch ingestion branches into dimensional analytics and review intelligence; CDC is separate.');
function add(tag,attrs,text){const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text)n.textContent=text;svg.append(n);return n;}
function box(x,y,w,h,lines){add('rect',{x,y,width:w,height:h,rx:8,fill:'var(--panel)',stroke:'var(--accent)'});lines.forEach((line,i)=>add('text',{x:x+w/2,y:y+20+i*17,'text-anchor':'middle',fill:'var(--text)','font-size':13},line));}
function arrow(d,x,y){add('path',{d,fill:'none',stroke:'var(--accent)','stroke-width':2});add('path',{d:`M${x-5} ${y-7} L${x} ${y} L${x+5} ${y-7}`,fill:'none',stroke:'var(--accent)','stroke-width':2});}
box(250,10,260,42,['7 CSV datasets · 35.09M rows']);box(250,68,260,42,['Python validation → AWS S3']);box(250,126,260,42,['Snowflake RAW · COPY INTO']);box(250,184,260,42,['dbt staging']);[52,110,168].forEach(y=>arrow(`M380 ${y} V${y+16}`,380,y+16));arrow('M380 226 V240 H190 V256',190,256);arrow('M380 240 H570 V256',570,256);box(20,256,340,60,['Dimensional analytics','Facts · dimensions · SCD Type 2']);box(400,256,340,60,['Review intelligence','OpenRouter enrichment · embeddings']);arrow('M190 316 V332',190,332);arrow('M570 316 V332',570,332);box(20,332,340,60,['Analytics marts','Reporting']);box(400,332,340,60,['Snowflake AI · vector retrieval','RAG · guarded Text-to-SQL']);box(20,414,720,48,['Orchestration: Airflow / Docker · dbt tests · audit logging']);box(20,480,720,60,['Separate CDC demonstration (not connected to batch)','MySQL binlog → Python collector → S3 JSONL + checkpoint']);wrap.append(svg);const zoom=element('button','Enlarge diagram','diagram-zoom');zoom.type='button';zoom.setAttribute('aria-pressed','false');zoom.addEventListener('click',()=>{const on=wrap.classList.toggle('zoomed');zoom.textContent=on?'Fit diagram':'Enlarge diagram';zoom.setAttribute('aria-pressed',String(on));});figure.append(zoom,wrap,element("figcaption","CDC is a separate demonstration; orchestration coordinates the batch and AI workflows.","note"));return figure;};
