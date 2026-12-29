# SPDX-License-Identifier: Apache-2.0
# Generates standard/mappings/views/continuum-*.svg, one view of the continuum per tradition, from one table.
# Run from the repository root: python scripts/generate-continuum-views.py
from xml.sax.saxutils import escape
ROWS=["Enterprise and band","Organisation unit and team","Platform","Product","Product feature","Domain and subdomain","Capability","Bounded context","Architecture building block","Solution building block","Architecture pattern and reference architecture","Service, the deployable unit","Module and component","Deployment node","Store","Contracts","Outcome and use case","Consideration and decision"]
VIEWS={
 "c4":("C4 view","The C4 model (Simon Brown): software system, container, component, code, with landscape, dynamic and deployment diagrams","#1168BD",[
  ("System landscape diagram","every software system and person, one level up from a system context",'full'),
  ("","C4 names no team or organisation; who owns a system is an annotation",'none'),
  ("Software system, one or several","the highest C4 abstraction; who owns it is an annotation, not a concept",'partial'),
  ("","C4 describes software, not what a consumer is offered",'none'),
  ("","a feature is behaviour; C4 draws structure",'none'),
  ("","C4 is agnostic about how an estate is divided",'none'),
  ("","no business level",'none'),
  ("Software system, or a group of containers","Brown: a bounded context often maps to a software system; C4 does not define it",'partial'),
  ("","no logical, technology-agnostic level",'none'),
  ("","containers are already technology-bound",'none'),
  ("Dynamic diagram","a collaboration drawn over a context or container diagram, like a scenario; no pattern abstraction",'partial'),
  ("Container","a runtime boundary around code that is executed or data that is stored",'full'),
  ("Component","a grouping of related functionality behind an interface, inside one container",'full'),
  ("Deployment node","where containers run: infrastructure and container instances",'full'),
  ("Container (database)","C4 counts a database as a container; this bundle counts it as a resource",'partial'),
  ("Relationship","a line carrying technology and protocol; no first-class API element",'partial'),
  ("","outside C4",'none'),
  ("","outside C4; Brown points to architecture decision records",'none')]),
 "togaf":("TOGAF view","The TOGAF Standard, 10th edition: the Enterprise Continuum, building blocks and the content metamodel, with the Business Capabilities guide and O-AA","#8B5E3C",[
  ("Enterprise Continuum; Architecture Landscape","foundation to organisation-specific; strategic, segment and capability architectures",'full'),
  ("Organisation Unit; Actor","the content metamodel's organisation unit, which owns and governs",'full'),
  ("Organization Unit providing Business Services","no platform element; the Digital Business Reference Model guide comes closest",'partial'),
  ("Product","a core metamodel element since 9.2: an output offered to customers",'full'),
  ("Business Service of a Product","the capability a product offers its consumer; feature is not a TOGAF word",'partial'),
  ("","TOGAF's domains are Business, Data, Application and Technology: a different sense of the word",'none'),
  ("Business Capability","Series Guide: Business Capabilities, version 2: the map, its levels and maturity",'full'),
  ("","not in TOGAF; the Open Group's O-AA (2020) brings it in",'none'),
  ("Architecture Building Block","a package of functionality at the logical level with published interfaces",'full'),
  ("Solution Building Block","real products or custom developments, in the Solutions Continuum",'full'),
  ("Architecture pattern; reference architecture","assets of the Architecture Continuum at each generality",'full'),
  ("Physical Application Component","the implementation-level application component",'partial'),
  ("Logical Application Component","",'partial'),
  ("Physical Technology Component; Location","",'full'),
  ("Physical Data Component","",'full'),
  ("Contract; Interface","contracts on business and application services",'full'),
  ("Driver, Goal, Objective; Business Process","Architecture Vision; use case is not a TOGAF element",'partial'),
  ("Architecture Requirement; the governance log","the Architecture Repository's decision log",'partial')]),
 "ddd":("Domain-driven design view","Evans and Vernon, with Khononov, Tune and the DDD community's context mapping and EventStorming","#0F8C7E",[
  ("","DDD stops at the domain",'none'),
  ("The team that owns a context","team ownership is Conway's law, assumed rather than defined by DDD",'partial'),
  ("","a team owns a context (Conway); the platform is Team Topologies' word",'none'),
  ("Product taxonomy","Tune (2024); not in Evans",'partial'),
  ("","a feature usually spans contexts; DDD reasons inside them",'none'),
  ("Domain; Subdomain: core, supporting, generic","the problem space, which the continuum calls the demand space",'full'),
  ("","DDD reasons in subdomains, not capabilities",'none'),
  ("Bounded Context; Ubiquitous Language; Context Map","the solution-space boundary and the relationships between contexts",'full'),
  ("","no logical building block; the model inside a context is tactical",'none'),
  ("","",'none'),
  ("Context map patterns","published language, open host service, anti-corruption layer, conformist, customer and supplier, shared kernel",'partial'),
  ("A microservice between an aggregate and a context","deployment is outside DDD; the sizing rule is the Azure Architecture Center's",'partial'),
  ("Aggregate, Entity, Value Object, Domain Service, Domain Event, Module","tactical design",'full'),
  ("","",'none'),
  ("Repository","an abstraction over persistence, not the store itself",'partial'),
  ("Published Language; Open Host Service","",'full'),
  ("Domain Vision Statement; Core Domain","",'partial'),
  ("","",'none')]),
 "archimate":("ArchiMate view","ArchiMate 3.2: motivation, strategy, business, application, technology and implementation layers","#6B4FBB",[
  ("Grouping; Location; Plateau","",'partial'),
  ("Business Actor; Business Role","an organisation unit is modelled as an actor",'full'),
  ("Business Actor; Application Collaboration","no platform element",'partial'),
  ("Product","a business composite of services with a contract",'full'),
  ("Business Service aggregated by a Product","",'partial'),
  ("Grouping","",'partial'),
  ("Capability","strategy layer, with Resource, Value Stream and Course of Action",'full'),
  ("Grouping; Application Collaboration","no bounded context element",'partial'),
  ("Application Component (logical); Application Function","",'full'),
  ("Application Component (physical); System Software","",'full'),
  ("Viewpoint","views, not patterns",'partial'),
  ("Artifact assigned to a Node, realising an Application Component","",'full'),
  ("Application Component composition","",'partial'),
  ("Node; Device; Technology Service","",'full'),
  ("Artifact; Data Object","",'full'),
  ("Application Interface; Application Service; Contract","",'full'),
  ("Outcome, Goal, Driver; Business Process","motivation layer",'full'),
  ("Assessment; Principle; Requirement","",'partial')]),
 "platform":("Platform engineering view","Team Topologies (2nd edition), the CNCF Platforms White Paper and maturity model, Hohpe's Platform Strategy, and the Backstage system model","#B8442A",[
  ("Platform of platforms; Backstage Domain","bands of platforms, consumed down and through contracts",'full'),
  ("Platform team; stream-aligned team","the team types that own and consume platforms",'full'),
  ("Platform; platform team; Backstage System","the Thinnest Viable Platform",'full'),
  ("Platform as a product","",'full'),
  ("The stream-aligned team's flow of features","what a stream delivers",'partial'),
  ("Backstage Domain; a stream-aligned flow","",'partial'),
  ("Platform capabilities","the CNCF white paper's capability domains, and the maturity model's five aspects",'full'),
  ("Stream-aligned team boundary; Independent Service Heuristics","",'partial'),
  ("","",'none'),
  ("","",'none'),
  ("Golden path; paved road; Backstage Software Template","",'partial'),
  ("Backstage Component of type service; independently deployable","",'full'),
  ("Backstage Component of type library","",'partial'),
  ("Infrastructure; capability providers","",'partial'),
  ("Backstage Resource","",'full'),
  ("Self-service interfaces; Backstage API","",'full'),
  ("Platform measures: DORA, SPACE, net promoter","",'partial'),
  ("","",'none')]),
 "wellarchitected":("Well-Architected view","The AWS, Azure and Google Cloud Well-Architected frameworks, their architecture centres and prescriptive guidance","#D97706",[
  ("Landing zone; Cloud Adoption Framework; AWS Organizations","above the workload",'partial'),
  ("Workload team; account and management-group structure","who owns a workload, by account rather than by team",'partial'),
  ("An account or landing zone per team","no platform element",'partial'),
  ("Workload","the unit the frameworks judge",'full'),
  ("","the frameworks judge the workload, not what it does",'none'),
  ("Business domain (REL03-BP02)","",'partial'),
  ("","",'none'),
  ("Services around business domains; a bubble context behind an ACL","AWS reliability pillar; Azure DDD guidance",'partial'),
  ("","the frameworks are physical",'none'),
  ("The cloud services chosen","",'full'),
  ("Reference architecture; Lens; Perspective","the AWS and Azure Architecture Centers; sixteen AWS lenses",'full'),
  ("Workload component","",'partial'),
  ("The aggregate as the lower bound of a microservice","Azure Architecture Center",'partial'),
  ("Account, region, availability zone, runtime","",'full'),
  ("Data","reliability, security and cost practices for data",'partial'),
  ("APIs; event-driven integration guidance","",'partial'),
  ("The workload's business goals; the pillars as quality attributes","",'full'),
  ("Architecture decision record","the AWS Prescriptive Guidance ADR process",'full')]),
 "teamtopologies":("Team Topologies view","Skelton and Pais, Team Topologies (2nd edition, 2025): four team types, three interaction modes, fracture planes, the Team API and the Thinnest Viable Platform","#2A6F4E",[
  ("Platform groupings; the thinnest viable platform in each band","a platform can itself be composed of platforms",'partial'),
  ("Team type; team of teams","four team types, and a grouping of teams for funding and management",'full'),
  ("Platform team, X-as-a-Service","owns the platform as a product for stream-aligned teams",'full'),
  ("The stream a stream-aligned team is aligned to","a product, a service, a user journey or a persona; the team owns its flow of change end to end",'full'),
  ("The flow of change through the stream","features are what flows; the team builds, runs and fixes them",'partial'),
  ("Fracture plane: business domain","the default seam; also regulatory, cadence, location, risk, performance, technology and persona",'full'),
  ("","not a Team Topologies concept; a platform's capabilities are what its Team API offers",'none'),
  ("One stream-aligned team per context; Independent Service Heuristics","the boundary a team can own without excess cognitive load",'full'),
  ("","",'none'),
  ("Complicated-subsystem team's component","where deep expertise is isolated behind an interface",'partial'),
  ("","",'none'),
  ("Owned end to end by one team","build, run and fix, with the on-call that follows",'partial'),
  ("","",'none'),
  ("Provided by the platform team as a service","infrastructure consumed X-as-a-Service",'partial'),
  ("","",'none'),
  ("Team API; interaction modes: collaboration, X-as-a-Service, facilitating","how a team is used and how teams work together",'full'),
  ("The stream-aligned team's business outcome","the measure a team is held to, with cognitive load as the constraint",'partial'),
  ("Enabling team, facilitating","helps a team find and take a decision; does not take it",'partial')]),
}
W,H=1240,774; TOP=70; RH=34; LX,LW=24,300; RX,RW=440,776
for key,(title,subtitle,accent,rows) in VIEWS.items():
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Segoe UI, Helvetica, Arial, sans-serif">',
         f'<title>{escape(title)}: the continuum in this tradition\'s vocabulary</title>',
         '<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3A4A66"/></marker></defs>',
         f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>',
         f'<text x="24" y="30" font-size="18" font-weight="600" fill="#1B2A4A">{escape(title)}: the continuum in this tradition\'s words</text>',
         f'<text x="24" y="50" font-size="12" fill="#5A6A86">{escape(subtitle)}</text>',
         f'<text x="{LX}" y="{TOP-8}" font-size="11" fill="#5A6A86" letter-spacing="1">THE CONTINUUM</text>',
         f'<text x="{RX}" y="{TOP-8}" font-size="11" fill="#5A6A86" letter-spacing="1">{escape(title.upper().replace(" VIEW",""))}</text>']
    bands=[(0,7,'#EEF2FB'),(7,11,'#EDF7F4'),(11,16,'#FFF4E8'),(16,18,'#F3F4F7')]
    for s,e,c in bands:
        out.append(f'<rect x="{LX-8}" y="{TOP+s*RH-4}" width="{LW+16}" height="{(e-s)*RH}" fill="{c}" rx="6"/>')
    for i,name in enumerate(ROWS):
        y=TOP+i*RH; term,note,cov=rows[i]
        out.append(f'<rect x="{LX}" y="{y}" width="{LW}" height="{RH-8}" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="1.2" rx="4"/>')
        out.append(f'<text x="{LX+8}" y="{y+17}" font-size="12" font-weight="600" fill="#1B2A4A">{escape(name)}</text>')
        if cov=='none':
            out.append(f'<line x1="{LX+LW}" y1="{y+13}" x2="{RX-6}" y2="{y+13}" stroke="#C9CED8" stroke-width="1" stroke-dasharray="3 3"/>')
            txt='not a concept here' if not note else 'not a concept here: '+note
            out.append(f'<text x="{RX+8}" y="{y+17}" font-size="11" fill="#8A94A6" font-style="italic">{escape(txt)}</text>')
        else:
            dash='' if cov=='full' else ' stroke-dasharray="5 3"'
            out.append(f'<line x1="{LX+LW}" y1="{y+13}" x2="{RX-2}" y2="{y+13}" stroke="#3A4A66" stroke-width="1.2" marker-end="url(#a)"/>')
            out.append(f'<rect x="{RX}" y="{y}" width="{RW}" height="{RH-8}" fill="#FFFFFF" stroke="{accent}" stroke-width="1.4" rx="4"{dash}/>')
            out.append(f'<text x="{RX+8}" y="{y+17}" font-size="12" fill="#1B2A4A"><tspan font-weight="600">{escape(term)}</tspan>'+(f'<tspan fill="#3A4A66" font-size="11">  {escape(note)}</tspan>' if note else '')+'</text>')
    ly=TOP+len(ROWS)*RH+10
    out.append(f'<rect x="24" y="{ly}" width="{W-48}" height="{H-ly-16}" fill="#FFFFFF" stroke="#D6DAE3" rx="6"/>')
    out.append(f'<rect x="40" y="{ly+14}" width="56" height="16" fill="#FFFFFF" stroke="{accent}" stroke-width="1.4" rx="3"/><text x="104" y="{ly+26}" font-size="11" fill="#3A4A66">the tradition defines this level</text>')
    out.append(f'<rect x="330" y="{ly+14}" width="56" height="16" fill="#FFFFFF" stroke="{accent}" stroke-width="1.4" rx="3" stroke-dasharray="5 3"/><text x="394" y="{ly+26}" font-size="11" fill="#3A4A66">the tradition has a near concept, mapped with a loss stated in the note</text>')
    out.append(f'<text x="860" y="{ly+26}" font-size="11" fill="#8A94A6" font-style="italic">not a concept here: the tradition does not cover this level</text>')
    out.append(f'<text x="40" y="{ly+52}" font-size="11" fill="#3A4A66">Left, the continuum\'s levels, grouped as demand space, solution space, runtime and the kinds beside the thread. Right, what this tradition calls each one. The full mapping, with references, is in standard/mappings/continuum-views.md.</text>')
    out.append('</svg>')
    open(f'standard/mappings/views/continuum-{key}.svg','w',encoding='utf-8').write('\n'.join(out)+'\n')
    print('wrote',key)
