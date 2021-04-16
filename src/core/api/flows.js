import { useQuery, useQueryClient, useMutation } from 'react-query'
import { FlowService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from 'core/helpers/common'
import { useMemo } from 'react'

// const REFRESH_INTERVAL = 10 * 1000

export function useFlows(projectId) {
  const cacheKey = ['flow', { id: projectId || undefined }]
  const query = async () => {
    try {
      const {
        data: { flows },
      } = await FlowService.list(projectId, {
        sort: 'createdAt',
      })
      return flows
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    refetchOnWindowFocus: false,
  })
}

export function useFlow(id) {
  const cacheKey = ['flow', { id: id || undefined }]
  const query = async () => {
    try {
      const {
        data: { flow },
      } = await FlowService.get(id)
      return flow
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    enabled: !!id,
    refetchOnWindowFocus: false,
    staleTime: 5 * 1000,
  })
}

export function useCreateFlow() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { flow },
    } = await FlowService.create(data.flow)
    return flow
  }
  return useMutation(mutator, {
    onSuccess: (data, variables) => {
      // update cache for flow by id
      const cacheKey = ['flow', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by flow.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Flow "${data.name}" successfully created`)
    },
    onError: (error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useUpdateFlow() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { flow },
    } = await FlowService.update(data.flow.id, data.flow)
    return flow
  }
  return useMutation(mutator, {
    onSuccess: (data, variables) => {
      // update cache for flow by id
      const cacheKey = ['flow', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by flow.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Flow "${data.name}" successfully updated`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDeleteFlow() {
  const queryClient = useQueryClient()
  const mutator = async ({ flow }) => FlowService.destroy(flow.id)
  return useMutation(mutator, {
    // onMutate: async (data) => {
    //   const cacheKey = ['project', { id: data.projectId }]
    //   const oldProject = queryClient.getQueryData(cacheKey)
    //   if (!oldProject) return { oldProject }
    //   // update cache for project by flow.projectId
    //   const flows = oldProject.flows.filter((v) => v.id !== data.id)
    //   queryClient.setQueryData(cacheKey, () => ({ ...oldProject, flows }))
    //   return { oldProject }
    // },
    onSuccess: (data, variables) => {
      // update cache for flow by id
      const cacheKey = ['flow', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
      // invalidate cache for project by flow.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Flow "${variables.flow.name}" successfully deleted`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.projectId }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDuplicateFlow() {
  const queryClient = useQueryClient()
  const mutator = async ({ flowId, name }) => FlowService.duplicate(flowId, { name })
  return useMutation(mutator, {
    onSuccess: (data, variables) => {
      // update cache for flow by id
      const cacheKey = ['flow', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by flow.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Flow "${variables.name}" successfully created`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.projectId }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useRearrangeFlow() {
  const queryClient = useQueryClient()
  const mutator = async ({ flowId, groupId, position }) => {
    await FlowService.rearrange(flowId, groupId, position)
  }
  return useMutation(mutator, {
    onMutate: async (variables) => {
      const cacheKey = ['project', { id: variables.projectId }]
      const project = queryClient.getQueryData(cacheKey)
      if (!project) return
      // rearrange group to provide instant D'n'D feedback
      let flow, targetGroup
      for (let i = 0, len = project.entities.length; i < len; i++) {
        const entity = project.entities[i]
        const groups = entity.groups
        for (let j = 0, groupLen = groups.length; j < groupLen; j++) {
          const group = groups[j]
          const oldIndex = group.flows.findIndex((f) => f.id === variables.flowId)
          if (oldIndex > -1) {
            [flow] = group.flows.splice(oldIndex, 1)
            if (flow.groupId === variables.groupId) {
              targetGroup = group
            } else {
              targetGroup = project.entities.map(entity => entity.groups).flat().find((group) => group.id === variables.groupId)
            }
            break
          }
        }
      }
      targetGroup.flows.splice(variables.position, 0, flow)
      queryClient.setQueryData(cacheKey, () => ({ ...project }))
    },
    onSuccess: (data, variables) => {
      // invalidate cache for project
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
    },
    onError: (error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useFlowCategories() {
  return useMemo(() => ({
    profitLossOptions,
    profitLossSubcategoryOptions,
    cashFlowOptions,
    balanceSheetOptions,
    balanceSheetSubcategoryOptions,
  }), [])
}

const cashFlowOptions = [
  { id: 'operating', label: 'Operating' },
  { id: 'investing', label: 'Investing' },
  { id: 'financing', label: 'Financing' },
]

const profitLossOptions = [
  {
    id: 'direct',
    name: 'Direct',
    flowType: 'inflow,outflow',
    cashFlow: 'operating',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
  },
  {
    id: 'indirect',
    name: 'Indirect',
    flowType: 'inflow,outflow',
    cashFlow: '',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
  },
  {
    id: 'taxes',
    name: 'Taxes',
    flowType: 'outflow',
    cashFlow: '',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
  },
  {
    id: 'dividends',
    name: 'Dividends',
    flowType: 'outflow',
    cashFlow: 'financing',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
  },
  {
    id: 'none',
    name: 'None',
    flowType: 'inflow,outflow,loan',
    cashFlow: '',
    balanceSheet: 'assets,liabilities,equity',
  },
]

const profitLossSubcategoryOptions = [
  {
    id: 'revenue',
    name: 'Revenue',
    flowType: 'inflow',
    cashFlow: 'operating',
    profitLoss: 'direct',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 1,
  },
  {
    id: 'cogs',
    name: 'COGS',
    flowType: 'outflow',
    cashFlow: 'operating',
    profitLoss: 'direct',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 2,
  },
  {
    id: 'sga',
    name: 'SG&A',
    flowType: 'outflow',
    cashFlow: 'operating',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 3,
  },
  {
    id: 'unusual-income',
    name: 'Unusual Income',
    flowType: 'inflow',
    cashFlow: 'operating',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 4,
  },
  {
    id: 'unusual-expense',
    name: 'Unusual Expense',
    flowType: 'outflow',
    cashFlow: 'operating',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 5,
  },
  {
    id: 'other-income',
    name: 'Other Income',
    flowType: 'inflow',
    cashFlow: '',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 6,
  },
  {
    id: 'other-expense',
    name: 'Other Expense',
    flowType: 'outflow',
    cashFlow: '',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 7,
  },
  {
    id: 'interest-income',
    name: 'Interest Income',
    flowType: 'inflow',
    cashFlow: '',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 8,
  },
  {
    id: 'interest-expense',
    name: 'Interest Expense',
    flowType: 'outflow',
    cashFlow: '',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 9,
  },
  {
    id: 'taxes-operating',
    name: 'Taxes - Operating',
    flowType: 'outflow',
    cashFlow: 'operating',
    profitLoss: 'taxes',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 12,
  },
  {
    id: 'taxes-financing',
    name: 'Taxes - Financing',
    flowType: 'outflow',
    cashFlow: 'financing',
    profitLoss: 'taxes',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 13,
  },
  {
    id: 'taxes-investing',
    name: 'Taxes - Investing',
    flowType: 'outflow',
    cashFlow: 'investing',
    profitLoss: 'taxes',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 14,
  },
  {
    id: 'dividends',
    name: 'Dividends',
    flowType: 'outflow',
    cashFlow: 'financing',
    profitLoss: 'dividends',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 15,
  },
  {
    id: 'depreciation',
    name: 'Depreciation & Amortization',
    flowType: 'outflow',
    cashFlow: 'investing',
    profitLoss: 'indirect',
    balanceSheet: 'equity',
    balanceSheetSubcategory: 'retained-earnings',
    sortOrder: 16,
  },
]

const balanceSheetOptions = [
  { id: 'assets', label: 'Assets' },
  { id: 'liabilities', label: 'Liabilities' },
  { id: 'equity', label: 'Equity' },
]

const balanceSheetSubcategoryOptions = [
  {
    id: 'cash',
    name: 'Cash',
    selectable: false,
    flowType: 'inflow,outflow',
    cashFlow: '',
    profitLoss: 'none',
    balanceSheet: '',
    sortOrder: 1,
  },
  {
    id: 'receivables',
    name: 'Receivables',
    selectable: false,
    flowType: 'inflow',
    cashFlow: '',
    profitLoss: 'none',
    balanceSheet: '',
    sortOrder: 1,
  },
  {
    id: 'prepaid-expenses',
    name: 'Prepaid Expenses',
    selectable: false,
    flowType: 'outflow',
    cashFlow: '',
    profitLoss: 'none',
    balanceSheet: '',
    sortOrder: 1,
  },
  {
    id: 'accrued-income',
    name: 'Accrued Income',
    selectable: false,
    flowType: 'inflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: '',
    sortOrder: 1,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    selectable: true,
    flowType: 'outflow',
    cashFlow: 'operating',
    profitLoss: '',
    balanceSheet: 'assets',
    sortOrder: 2,
  },
  {
    id: 'securities',
    name: 'Securities',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: 'investing,financing',
    profitLoss: '',
    balanceSheet: 'assets',
    sortOrder: 3,
  },
  {
    id: 'accrued-expenses',
    name: 'Accrued Expenses',
    selectable: false,
    flowType: 'outflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: '',
    sortOrder: 4,
  },
  {
    id: 'payables',
    name: 'Payables',
    selectable: false,
    flowType: 'outflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: 'liabilities',
    sortOrder: 5,
  },
  {
    id: 'unearned-income',
    name: 'Unearned Income',
    selectable: false,
    flowType: 'inflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: '',
    sortOrder: 5,
  },
  {
    id: 'other-assets',
    name: 'Other Assets',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: 'investing,financing',
    profitLoss: '',
    balanceSheet: 'assets',
    sortOrder: 5,
  },
  {
    id: 'other-liabilities',
    name: 'Other Liabilities',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: 'investing,financing',
    profitLoss: '',
    balanceSheet: 'liabilities',
    sortOrder: 6,
  },
  {
    id: 'other-equity',
    name: 'Other Equity',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: 'investing,financing',
    profitLoss: '',
    balanceSheet: 'equity',
    sortOrder: 7,
  },
  {
    id: 'debt',
    name: 'Debt',
    selectable: true,
    flowType: 'loan,inflow,outflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: 'liabilities',
    sortOrder: 5,
  },
  {
    id: 'funding',
    name: 'Funding',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: 'financing',
    profitLoss: '',
    balanceSheet: 'equity',
    sortOrder: 8,
  },
  {
    id: 'retained-earnings',
    name: 'Retained Earnings',
    selectable: true,
    flowType: 'inflow,outflow',
    cashFlow: '',
    profitLoss: '',
    balanceSheet: 'equity',
    sortOrder: 9,
  },
]
