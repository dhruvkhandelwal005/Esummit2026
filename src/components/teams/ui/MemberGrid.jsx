import React from 'react';
import { motion } from 'framer-motion';
import { memberStagger } from '../utils/animations';
import { MemberCard } from './MemberCard';
import '../styles/teams.css';

export function MemberGrid({ members, domainId }) {
  // Sort members by role priority: Lead → Co-Lead → Senior → Junior
  const roleOrder = {
    'lead': 0,
    'co-lead': 1,
    'senior member': 2,
    'junior member': 3,
    'operations chief': 4,
    'startup street lead': 5,
    'pitchers lead': 5,
    'maximize lead': 5,
    'workshop lead': 5,
    'src': 6,
    'coordination': 7
  };

  const sortedMembers = [...members].sort((a, b) => {
    const roleA = a.role.toLowerCase();
    const roleB = b.role.toLowerCase();
    return (roleOrder[roleA] ?? 99) - (roleOrder[roleB] ?? 99);
  });

  // For specific domains (ECell core), show priority roles before leads
  const corePriorityRoles = ['president', 'secretary', 'startup head'];
  let priorityMembers = [];
  let remaining = sortedMembers;
  if (domainId === 'core_team') {
    priorityMembers = sortedMembers.filter(m => corePriorityRoles.includes(m.role.toLowerCase()));
    // remove priority members from the remaining list so they don't get duplicated
    const prioritySet = new Set(priorityMembers.map(m => `${m.name}-${m.role}`));
    remaining = sortedMembers.filter(m => !prioritySet.has(`${m.name}-${m.role}`));
    // If there's a "Project Head" role, remove it from remaining now so it won't appear
    // in the 'others' row later. We'll insert it into the leads group after grouping.
    const projIndex = remaining.findIndex(m => /project head/i.test(m.role));
    if (projIndex !== -1) {
      // extract and store on the remaining array
      const [proj] = remaining.splice(projIndex, 1);
      // attach to a temp field so we can add it to leads after grouping
      remaining.__projectHead = proj;
    }
  }

  // Group members by role hierarchy - NO DUPLICATES, ONLY FROM JSON
  const leads = remaining.filter(m => {
    const role = m.role.toLowerCase();
    return role === 'lead' || (role.includes('lead') && role !== 'co-lead');
  });
  const coLeads = remaining.filter(m => m.role.toLowerCase() === 'co-lead');
  const seniors = remaining.filter(m => m.role.toLowerCase() === 'senior member');
  const juniors = remaining.filter(m => m.role.toLowerCase() === 'junior member');
  const others = remaining.filter(m => {
    const role = m.role.toLowerCase();
    return !['lead', 'co-lead', 'senior member', 'junior member'].includes(role) && !role.includes('lead');
  });
  // If we extracted a project head earlier, add it at the start of leads
  if (domainId === 'core_team' && remaining.__projectHead) {
    leads.unshift(remaining.__projectHead);
    delete remaining.__projectHead;
  }

  // Create unique key generator - ensures no duplicates
  const getUniqueKey = (member, groupIndex, itemIndex) => {
    return member.id || `${member.name}-${member.role}-${groupIndex}-${itemIndex}`;
  };

  return (
    <motion.div
      className="member-grid-expanded"
      variants={memberStagger}
      initial="hidden"
      animate="visible"
    >
      {/* Priority members for specific domains (e.g., ECell core) */}
      {priorityMembers && priorityMembers.length > 0 && (
        <div className="member-row member-row--priority">
          {priorityMembers.map((member, index) => (
            <MemberCard
              key={getUniqueKey(member, 'priority', index)}
              member={member}
              index={index}
              domainId={domainId}
            />
          ))}
        </div>
      )}
      {/* Lead/Co-Lead Row - ONLY render if members exist */}
      {(leads.length > 0 || coLeads.length > 0) && (
        <div className="member-row member-row--leads">
          {[...leads, ...coLeads].map((member, index) => (
            <MemberCard 
              key={getUniqueKey(member, 'leads', index)} 
              member={member} 
              index={index}
              domainId={domainId}
            />
          ))}
        </div>
      )}

      {/* Senior Members Row - ONLY render if members exist */}
      {seniors.length > 0 && (
        <div className="member-row member-row--seniors">
          {seniors.map((member, index) => (
            <MemberCard 
              key={getUniqueKey(member, 'seniors', index)} 
              member={member} 
              index={index} 
              domainId={domainId}
            />
          ))}
        </div>
      )}

      {/* Junior Members Row - ONLY render if members exist */}
      {juniors.length > 0 && (
        <div className="member-row member-row--juniors">
          {juniors.map((member, index) => (
            <MemberCard 
              key={getUniqueKey(member, 'juniors', index)} 
              member={member} 
              index={index}     
              domainId={domainId}
            />
          ))}
        </div>
      )}

      {/* Other Roles Row - ONLY render if members exist */}
      {others.length > 0 && (
        <div className="member-row member-row--others">
          {others.map((member, index) => (
            <MemberCard 
              key={getUniqueKey(member, 'others', index)} 
              member={member} 
              index={index} 
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

