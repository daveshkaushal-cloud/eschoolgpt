import type { AiCourse } from "./types";

/** E-School Summer AI Internship: up to six weeks, two classes per week. */
export const aiCourses: AiCourse[] = [
{
slug:"ai-for-everyone",title:"AI for Everyone",number:"01",
tagline:"Understand what AI is, what it can do and how to choose the right tools.",
summary:"A practical introduction to artificial intelligence, modern AI tools, prompting and responsible use.",
overview:["Start with the basics: what artificial intelligence means, how generative AI produces text and images, and how AI tools are changing everyday study and work. The focus is on understanding the possibilities without treating every AI answer as fact.","Learners explore different categories of AI tools, practise writing and improving prompts, compare outputs and learn how to verify information. The aim is to understand where AI is useful and how to use it thoughtfully."],
whatYouLearn:["What AI is and the difference between common AI technologies","How generative AI tools respond to prompts","Prompting with clear instructions, context and examples","AI tools for writing, research, images, audio and productivity","How to compare tools and choose one for a task","Recognising inaccurate output, checking facts and using AI responsibly"],
tools:["AI chat assistants","Image and media generation tools","Research and productivity assistants","Prompting and comparison workflows"],
practice:["Try the same task across different AI tools and compare the results","Improve a prompt through structured iterations","Use AI to organise information and create a useful first draft","Check an AI-generated answer against reliable source material"],
suitedTo:"Beginners, students and curious learners who want a practical starting point with AI.",duration:"Up to 6 weeks",classesPerWeek:2
},
{
slug:"smart-coding-with-ai",title:"Smart Coding with AI",number:"02",
tagline:"Use AI as a coding partner—from the first idea to a working website.",
summary:"Learn how AI can support coding and website development, choose tools for different tasks, and review and improve AI-generated code.",
overview:["Explore how AI is changing the way websites and software are developed. Learners see how coding assistants can help explain code, plan a page, create components, find errors and speed up repetitive tasks.","The course compares categories of AI development tools and introduces a practical workflow for building a small web experience. AI can suggest code, but learners are taught to understand what they use, test it and make the final decisions themselves."],
whatYouLearn:["How AI coding assistants work and where they are useful","Choosing tools for website planning, front-end development and debugging","Writing prompts for HTML, CSS, JavaScript and component-based interfaces","Using AI to explain code and troubleshoot errors","Reviewing, testing and improving generated code","Understanding limitations, security and the importance of human review"],
tools:["AI coding assistants","AI-enabled code editors","Web development tools","Browser and debugging tools"],
practice:["Turn a simple brief into a page plan with AI assistance","Build and refine a small website section","Ask AI to explain and debug a code example","Review the result in a browser and correct issues"],
suitedTo:"Beginners curious about coding, students learning web development and learners interested in AI-assisted software creation.",duration:"Up to 6 weeks",classesPerWeek:2
},
{
slug:"viral-lab-ai-creator-studio",title:"The Viral Lab: AI Creator Studio",number:"03",
tagline:"From a good prompt to images, video and content with a point of view.",
summary:"Learn creative fundamentals, prompting, AI image generation and the basics of video editing and content production.",
overview:["Good creative work starts before the tool opens. Learners are introduced to visual storytelling, content ideas, framing, sequencing and editing, then explore how prompts can guide AI image and video tools.","The programme moves through a simple creator workflow: shape an idea, write a prompt, generate options, select and refine assets, and assemble a short piece of content. Learners are encouraged to edit and review the output rather than publish the first result."],
whatYouLearn:["Creative briefs, content ideas and basic visual storytelling","What prompting is and how to write useful image and video prompts","Generating and refining images with AI tools","Exploring AI-assisted video creation and editing","Basic editing concepts: cuts, pacing, captions, audio and sequence","Preparing content for digital platforms and reviewing it before publishing"],
tools:["AI image generation tools","AI video tools","Video editing software","Captioning and content assistants"],
practice:["Turn a short brief into a set of image prompts","Generate and refine a small visual sequence","Plan and edit a short video or reel","Prepare a thumbnail, caption and final content check"],
suitedTo:"Aspiring creators, students and beginners interested in images, video editing and digital content.",duration:"Up to 6 weeks",classesPerWeek:2
},
{
slug:"smart-digital-marketing-internship",title:"Smart Digital Marketing Internship",number:"04",
tagline:"Understand digital ads, manage campaigns and use AI to work smarter.",
summary:"An introduction to Google Ads, Microsoft/Bing Ads and Meta Ads, campaign planning, advertising metrics and AI-assisted campaign workflows.",
overview:["Learn the language and moving parts of paid digital advertising. The programme introduces Google Ads, Microsoft Advertising (Bing) and Meta Ads, explaining how campaigns are structured, how audiences and budgets are considered, and what to monitor after a campaign goes live.","Learners unpack terms such as CPC, CPM, CTR, impressions, reach, conversions and CPA, then explore how AI can assist with research, audience ideas, ad copy variations and reporting. The emphasis is on understanding and responsible campaign management—not promising results."],
whatYouLearn:["The basics of digital marketing and paid advertising","How Google Ads, Microsoft/Bing Ads and Meta Ads are structured","Campaign objectives, audiences, budgets, keywords and placements","Metrics and abbreviations: CPC, CPM, CTR, CPA, reach and conversions","Campaign monitoring, optimisation and basic performance reporting","Using AI to brainstorm ad copy, organise research and support campaign analysis"],
tools:["Google Ads","Microsoft Advertising (Bing)","Meta Ads Manager","AI writing and analysis assistants"],
practice:["Read and interpret a sample campaign brief","Map an objective to a suitable campaign structure","Draft ad copy variations with AI and review them for accuracy","Read a sample performance report and explain its key metrics"],
suitedTo:"Beginners interested in digital marketing, advertising, social media campaigns and AI-supported marketing work.",duration:"Up to 6 weeks",classesPerWeek:2
}
];
export function getAiCourse(slug:string):AiCourse|undefined{return aiCourses.find((course)=>course.slug===slug);}
