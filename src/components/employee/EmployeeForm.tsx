import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Department, Employee } from "../../types/employee";
import { designationsByDepartment } from "../../constants/departments";
import { isValidEmployeeId, isValidName, isValidEmailUser } from "../../utils/validationUtils";

// every employee gets the same company email domain, so the form only asks
// for the part before the @ and this gets appended automatically
const COMPANY_DOMAIN = "@atlashr.com";

type FormFields = {
  empId: string;
  empName: string;
  empDepartment: Department | "";
  empDesignation: string;
  empEmailUser: string;
};

const emptyFields: FormFields = {
  empId: "",
  empName: "",
  empDepartment: "",
  empDesignation: "",
  empEmailUser: "",
};

type FormErrors = {
  empId: string;
  empName: string;
  empDepartment: string;
  empDesignation: string;
  empEmail: string;
};

const noErrors: FormErrors = {
  empId: "",
  empName: "",
  empDepartment: "",
  empDesignation: "",
  empEmail: "",
};

type EmployeeFormProps = {
  employees: Employee[];
  editingIndex: number | null;
  editingEmployee: Employee | null;
  onSubmit: (employeeData: Employee) => void;
};

export default function EmployeeForm({
  employees,
  editingIndex,
  editingEmployee,
  onSubmit,
}: EmployeeFormProps) {
  const [fields, setFields] = useState<FormFields>(emptyFields);
  const [errors, setErrors] = useState<FormErrors>(noErrors);

  // refs so a failed validation can move focus straight to the problem field
  const empIdRef = useRef<HTMLInputElement>(null);
  const empNameRef = useRef<HTMLInputElement>(null);
  const empDepartmentRef = useRef<HTMLSelectElement>(null);
  const empDesignationRef = useRef<HTMLSelectElement>(null);
  const empEmailRef = useRef<HTMLInputElement>(null);

  // when the parent puts an employee into "edit" mode, load that employee's
  // data into the fields; when it goes back to null, clear the form
  useEffect(() => {
    if (editingEmployee) {
      setFields({
        empId: editingEmployee.id,
        empName: editingEmployee.name,
        empDepartment: editingEmployee.department,
        empDesignation: editingEmployee.designation,
        empEmailUser: editingEmployee.email.replace(COMPANY_DOMAIN, ""),
      });
    } else {
      setFields(emptyFields);
    }
    setErrors(noErrors);
  }, [editingEmployee, editingIndex]);

  // checks whether this Employee ID is already used by someone else in the
  // list - when editing an existing row, that row's own ID doesn't count
  function isDuplicateId(value: string): boolean {
    return employees.some((emp, index) => emp.id === value && index !== editingIndex);
  }

  // same edit-mode exception as the ID check above
  function isDuplicateEmail(fullEmail: string): boolean {
    return employees.some(
      (emp, index) => emp.email.toLowerCase() === fullEmail.toLowerCase() && index !== editingIndex
    );
  }

  function handleIdChange(event: ChangeEvent<HTMLInputElement>) {
    setFields((prev) => ({ ...prev, empId: event.target.value }));
    setErrors((prev) => ({ ...prev, empId: "" }));
  }

  // strips out anything that isn't a letter or space as the person types,
  // so numbers/symbols never even make it into the field
  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    const cleaned = event.target.value.replace(/[^A-Za-z ]/g, "");
    setFields((prev) => ({ ...prev, empName: cleaned }));
    setErrors((prev) => ({ ...prev, empName: "" }));
  }

  function handleDepartmentChange(event: ChangeEvent<HTMLSelectElement>) {
    // changing department clears whichever designation was picked before,
    // since the old one might not belong to the newly selected department
    setFields((prev) => ({
      ...prev,
      empDepartment: event.target.value as Department,
      empDesignation: "",
    }));
    setErrors((prev) => ({ ...prev, empDepartment: "", empDesignation: "" }));
  }

  function handleDesignationChange(event: ChangeEvent<HTMLSelectElement>) {
    setFields((prev) => ({ ...prev, empDesignation: event.target.value }));
    setErrors((prev) => ({ ...prev, empDesignation: "" }));
  }

  // strips out "@" (and spaces) as the person types, so it's impossible to
  // end up with something like "name@gmail@atlashr.com"
  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    const cleaned = event.target.value.replace(/[@\s]/g, "");
    setFields((prev) => ({ ...prev, empEmailUser: cleaned }));
    setErrors((prev) => ({ ...prev, empEmail: "" }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const idValue = fields.empId.trim();
    const nameValue = fields.empName.trim();
    const emailUserValue = fields.empEmailUser.trim();

    // stop right here if the Employee ID isn't a plain whole number
    if (!isValidEmployeeId(idValue)) {
      setErrors((prev) => ({ ...prev, empId: "Employee ID must be a number." }));
      empIdRef.current?.focus();
      return;
    }

    // stop if that ID belongs to a different employee already in the list
    if (isDuplicateId(idValue)) {
      setErrors((prev) => ({ ...prev, empId: "That Employee ID is already taken." }));
      empIdRef.current?.focus();
      return;
    }

    // stop if the name contains anything other than letters and spaces
    if (!isValidName(nameValue)) {
      setErrors((prev) => ({ ...prev, empName: "Name can only contain letters and spaces." }));
      empNameRef.current?.focus();
      return;
    }

    // stop if no department was chosen - this check didn't exist in the old
    // project either (its <select required> was silently disabled by the
    // form's novalidate attribute), added here as a real fix
    if (!fields.empDepartment) {
      setErrors((prev) => ({ ...prev, empDepartment: "Please select a department." }));
      empDepartmentRef.current?.focus();
      return;
    }

    // stop if no designation was chosen - same gap, same fix
    if (!fields.empDesignation) {
      setErrors((prev) => ({ ...prev, empDesignation: "Please select a designation." }));
      empDesignationRef.current?.focus();
      return;
    }

    // stop if the email username has an "@" or other invalid character in it
    if (!isValidEmailUser(emailUserValue)) {
      setErrors((prev) => ({
        ...prev,
        empEmail: "Enter a valid username - letters, numbers, dots, hyphens only (no @).",
      }));
      empEmailRef.current?.focus();
      return;
    }

    const fullEmail = emailUserValue + COMPANY_DOMAIN;

    // stop if that email belongs to a different employee already in the list
    if (isDuplicateEmail(fullEmail)) {
      setErrors((prev) => ({ ...prev, empEmail: "That email is already in use." }));
      empEmailRef.current?.focus();
      return;
    }

    const employeeData: Employee = {
      id: idValue,
      name: nameValue,
      department: fields.empDepartment as Department,
      designation: fields.empDesignation,
      email: fullEmail,
      // new employees start Active; editing an employee keeps their current status
      status: editingEmployee?.status ?? "Active",
    };

    onSubmit(employeeData);
    setFields(emptyFields);
    setErrors(noErrors);
  }

  const availableDesignations = fields.empDepartment
    ? designationsByDepartment[fields.empDepartment]
    : [];

  return (
    <section className="form-card">
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">

          <div className="form-field">
            <label htmlFor="empId">Employee ID</label>
            <input
              ref={empIdRef}
              type="text"
              inputMode="numeric"
              id="empId"
              placeholder="e.g. 101"
              value={fields.empId}
              onChange={handleIdChange}
              className={errors.empId ? "invalid" : ""}
              required
            />
            {errors.empId && <span className="field-error">{errors.empId}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="empName">Employee Name</label>
            <input
              ref={empNameRef}
              type="text"
              id="empName"
              placeholder="Full name"
              value={fields.empName}
              onChange={handleNameChange}
              className={errors.empName ? "invalid" : ""}
              required
            />
            {errors.empName && (
              <span className="field-error">Name can only contain letters and spaces.</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="empDepartment">Department</label>
            <select
              ref={empDepartmentRef}
              id="empDepartment"
              value={fields.empDepartment}
              onChange={handleDepartmentChange}
              className={errors.empDepartment ? "invalid" : ""}
              required
            >
              <option value="" disabled>Select department</option>
              <option value="HR">HR</option>
              <option value="CRM">CRM</option>
              <option value="Finance">Finance</option>
              <option value="Development">Development</option>
            </select>
            {errors.empDepartment && <span className="field-error">{errors.empDepartment}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="empDesignation">Designation</label>
            <select
              ref={empDesignationRef}
              id="empDesignation"
              value={fields.empDesignation}
              onChange={handleDesignationChange}
              disabled={!fields.empDepartment}
              className={errors.empDesignation ? "invalid" : ""}
              required
            >
              <option value="" disabled>
                {fields.empDepartment ? "Select designation" : "Select department first"}
              </option>
              {availableDesignations.map((title) => (
                <option key={title} value={title}>{title}</option>
              ))}
            </select>
            {errors.empDesignation && <span className="field-error">{errors.empDesignation}</span>}
          </div>

          <div className="form-field form-field-wide">
            <label htmlFor="empEmailUser">Email</label>
            <div className="email-input-group">
              <input
                ref={empEmailRef}
                type="text"
                id="empEmailUser"
                placeholder="e.g. ananya.sharma"
                value={fields.empEmailUser}
                onChange={handleEmailChange}
                className={errors.empEmail ? "invalid" : ""}
                required
              />
              <span className="email-domain">@atlashr.com</span>
            </div>
            {errors.empEmail && <span className="field-error">{errors.empEmail}</span>}
          </div>

        </div>

        <button type="submit" className="btn-primary">
          {editingIndex === null ? "Add Employee" : "Update Employee"}
        </button>
      </form>
    </section>
  );
}