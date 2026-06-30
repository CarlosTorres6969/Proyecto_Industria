import {
  agents,
  customers,
  departments,
  opportunities,
  workflows,
} from "@/data/mocks/mock-data";

export const getDepartmentById = (id: string) =>
  departments.find((department) => department.id === id);

export const getAgentById = (id: string) =>
  agents.find((agent) => agent.id === id);

export const getCustomerById = (id: string) =>
  customers.find((customer) => customer.id === id);

export const getOpportunityById = (id: string) =>
  opportunities.find((opportunity) => opportunity.id === id);

export const getWorkflowById = (id: string) =>
  workflows.find((workflow) => workflow.id === id);
