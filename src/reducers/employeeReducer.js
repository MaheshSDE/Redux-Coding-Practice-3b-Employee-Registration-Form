const initialState = {
  employees: [],
  currentEmployee: null,
}

const employeeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'REGISTER_EMPLOYEE':
      return {
        ...state,
        employees: [...state.employees, action.payload],
        currentEmployee: action.payload,
      }
    default:
      return state
  }
}

export default employeeReducer
