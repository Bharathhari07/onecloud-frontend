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

// shared exact-px classes for every input/select in this form, matched to
// employee-management.css's .form-field input/select rule
const fieldClasses =
  "focus:outline-none focus:border-atlas-blue focus:ring-[3px] focus:ring-atlas-blue/10";
const fieldStyle = (invalid: boolean) => ({
  padding: "10px 12px",
  fontSize: "14px",
  border: `1.5px solid ${invalid ? "#d92d20" : "#e2e5ea"}`,
  borderRadius: "6px",
  fontFamily: "inherit",
});

export default function EmployeeForm({
  employees,
  editingIndex,
  editingEmployee,
  onSubmit,
}: EmployeeFormProps) {
  const [fields, setFields] = useState<FormFields>(emptyFields);
  const [errors, setErrors] = useState<FormErrors>(noErrors);

  const empIdRef = useRef<HTMLInputElement>(null);
  const empNameRef = useRef<HTMLInputElement>(null);
  const empDepartmentRef = useRef<HTMLSelectElement>(null);
  const empDesignationRef = useRef<HTMLSelectElement>(null);
  const empEmailRef = useRef<HTMLInputElement>(null);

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

  function isDuplicateId(value: string): boolean {
    return employees.some((emp, index) => emp.id === value && index !== editingIndex);
  }

  function isDuplicateEmail(fullEmail: string): boolean {
    return employees.some(
      (emp, index) => emp.email.toLowerCase() === fullEmail.toLowerCase() && index !== editingIndex
    );
  }

  function handleIdChange(event: ChangeEvent<HTMLInputElement>) {
    setFields((prev) => ({ ...prev, empId: event.target.value }));
    setErrors((prev) => ({ ...prev, empId: "" }));
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    const cleaned = event.target.value.replace(/[^A-Za-z ]/g, "");
    setFields((prev) => ({ ...prev, empName: cleaned }));
    setErrors((prev) => ({ ...prev, empName: "" }));
  }

  function handleDepartmentChange(event: ChangeEvent<HTMLSelectElement>) {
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

    if (!isValidEmployeeId(idValue)) {
      setErrors((prev) => ({ ...prev, empId: "Employee ID must be a number." }));
      empIdRef.current?.focus();
      return;
    }
    if (isDuplicateId(idValue)) {
      setErrors((prev) => ({ ...prev, empId: "That Employee ID is already taken." }));
      empIdRef.current?.focus();
      return;
    }
    if (!isValidName(nameValue)) {
      setErrors((prev) => ({ ...prev, empName: "Name can only contain letters and spaces." }));
      empNameRef.current?.focus();
      return;
    }
    if (!fields.empDepartment) {
      setErrors((prev) => ({ ...prev, empDepartment: "Please select a department." }));
      empDepartmentRef.current?.focus();
      return;
    }
    if (!fields.empDesignation) {
      setErrors((prev) => ({ ...prev, empDesignation: "Please select a designation." }));
      empDesignationRef.current?.focus();
      return;
    }
    if (!isValidEmailUser(emailUserValue)) {
      setErrors((prev) => ({
        ...prev,
        empEmail: "Enter a valid username - letters, numbers, dots, hyphens only (no @).",
      }));
      empEmailRef.current?.focus();
      return;
    }

    const fullEmail = emailUserValue + COMPANY_DOMAIN;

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
    <section className="bg-white border border-atlas-border rounded-[10px]" style={{ padding: "26px 28px" }}>
      <h2 className="text-atlas-navy" style={{ fontSize: "16px", marginBottom: "18px" }}>
        Add Employee
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>

          <div className="flex flex-col">
            <label htmlFor="empId" className="font-semibold text-gray-700" style={{ fontSize: "13px", marginBottom: "6px" }}>
              Employee ID
            </label>
            <input
              ref={empIdRef}
              type="text"
              inputMode="numeric"
              id="empId"
              placeholder="e.g. 101"
              value={fields.empId}
              onChange={handleIdChange}
              className={fieldClasses}
              style={fieldStyle(!!errors.empId)}
              required
            />
            {errors.empId && <span className="text-atlas-danger" style={{ fontSize: "12px", marginTop: "5px" }}>{errors.empId}</span>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="empName" className="font-semibold text-gray-700" style={{ fontSize: "13px", marginBottom: "6px" }}>
              Employee Name
            </label>
            <input
              ref={empNameRef}
              type="text"
              id="empName"
              placeholder="Full name"
              value={fields.empName}
              onChange={handleNameChange}
              className={fieldClasses}
              style={fieldStyle(!!errors.empName)}
              required
            />
            {errors.empName && (
              <span className="text-atlas-danger" style={{ fontSize: "12px", marginTop: "5px" }}>
                Name can only contain letters and spaces.
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="empDepartment" className="font-semibold text-gray-700" style={{ fontSize: "13px", marginBottom: "6px" }}>
              Department
            </label>
            <select
              ref={empDepartmentRef}
              id="empDepartment"
              value={fields.empDepartment}
              onChange={handleDepartmentChange}
              className={fieldClasses}
              style={fieldStyle(!!errors.empDepartment)}
              required
            >
              <option value="" disabled>Select department</option>
              <option value="HR">HR</option>
              <option value="CRM">CRM</option>
              <option value="Finance">Finance</option>
              <option value="Development">Development</option>
            </select>
            {errors.empDepartment && <span className="text-atlas-danger" style={{ fontSize: "12px", marginTop: "5px" }}>{errors.empDepartment}</span>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="empDesignation" className="font-semibold text-gray-700" style={{ fontSize: "13px", marginBottom: "6px" }}>
              Designation
            </label>
            <select
              ref={empDesignationRef}
              id="empDesignation"
              value={fields.empDesignation}
              onChange={handleDesignationChange}
              disabled={!fields.empDepartment}
              className={fieldClasses}
              style={fieldStyle(!!errors.empDesignation)}
              required
            >
              <option value="" disabled>
                {fields.empDepartment ? "Select designation" : "Select department first"}
              </option>
              {availableDesignations.map((title) => (
                <option key={title} value={title}>{title}</option>
              ))}
            </select>
            {errors.empDesignation && <span className="text-atlas-danger" style={{ fontSize: "12px", marginTop: "5px" }}>{errors.empDesignation}</span>}
          </div>

          <div className="flex flex-col" style={{ gridColumn: "1 / -1" }}>
            <label htmlFor="empEmailUser" className="font-semibold text-gray-700" style={{ fontSize: "13px", marginBottom: "6px" }}>
              Email
            </label>
            <div className="flex" style={{ maxWidth: "460px" }}>
              <input
                ref={empEmailRef}
                type="text"
                id="empEmailUser"
                placeholder="e.g. ananya.sharma"
                value={fields.empEmailUser}
                onChange={handleEmailChange}
                className={fieldClasses}
                style={{ ...fieldStyle(!!errors.empEmail), borderTopRightRadius: 0, borderBottomRightRadius: 0, borderRight: "none", flex: 1 }}
                required
              />
              <span
                className="flex items-center whitespace-nowrap text-atlas-grey-text"
                style={{
                  padding: "0 12px",
                  fontSize: "13.5px",
                  background: "#f4f6f9",
                  border: "1.5px solid #e2e5ea",
                  borderLeft: "none",
                  borderTopRightRadius: "6px",
                  borderBottomRightRadius: "6px",
                }}
              >
                @atlashr.com
              </span>
            </div>
            {errors.empEmail && <span className="text-atlas-danger" style={{ fontSize: "12px", marginTop: "5px" }}>{errors.empEmail}</span>}
          </div>

        </div>

        <button
          type="submit"
          className="text-white font-semibold cursor-pointer hover:bg-atlas-blue-dark transition-colors"
          style={{ padding: "11px 26px", fontSize: "14px", borderRadius: "7px", border: "none", background: "#1a56db" }}
        >
          {editingIndex === null ? "Add Employee" : "Update Employee"}
        </button>
      </form>
    </section>
  );
}