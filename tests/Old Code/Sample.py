import json
import numpy as np
import pandas as pd

class Employee:
    def __init__(self, emp_id, name, age, department, role, salary):
        self.emp_id = emp_id
        self.name = name
        self.age = age
        self.department = department
        self.role = role
        self.salary = salary
    
    def display(self):
        return {
            "emp_id": self.emp_id,
            "name": self.name,
            "age": self.age,
            "department": self.department,
            "role": self.role,
            "salary": self.salary
        }
    
    def update(self, name=None, age=None, department=None, role=None, salary=None):
        if name:
            self.name = name
        if age and age > 0:
            self.age = age
        if department:
            self.department = department
        if role:
            self.role = role
        if salary and salary > 0:
            self.salary = salary

class EmployeeManagementSystem:
    def __init__(self, filename="employees.json"):
        self.filename = filename
        self.load_data()
    
    def load_data(self):
        try:
            with open(self.filename, "r") as file:
                data = json.load(file)
                self.employees = {
                    emp_id: Employee(
                        emp_id=details.get("emp_id"),
                        name=details.get("name"),
                        age=details.get("age"),
                        department=details.get("department"),
                        role=details.get("role"),
                        salary=details.get("salary")
                    ) for emp_id, details in data.items()
                }
        except (FileNotFoundError, json.JSONDecodeError):
            self.employees = {}
    
    def save_data(self):
        with open(self.filename, "w") as file:
            json.dump({emp_id: emp.display() for emp_id, emp in self.employees.items()}, file, indent=4)
    
    def add_employee(self, emp_id, name, age, department, role, salary):
        if emp_id in self.employees:
            return "Employee ID already exists."
        if age <= 0 or salary <= 0:
            return "Invalid age or salary. Must be positive numbers."
        self.employees[emp_id] = Employee(emp_id, name, age, department, role, salary)
        self.save_data()
        return "Employee added successfully."
    
    def view_employee(self, emp_id):
        return self.employees[emp_id].display() if emp_id in self.employees else "Employee not found."
    
    def update_employee(self, emp_id, **kwargs):
        if emp_id not in self.employees:
            return "Employee not found."
        self.employees[emp_id].update(**kwargs)
        self.save_data()
        return "Employee updated successfully."
    
    def delete_employee(self, emp_id):
        if emp_id in self.employees:
            del self.employees[emp_id]
            self.save_data()
            return "Employee deleted successfully."
        return "Employee not found."
    
    def analytics(self):
        if not self.employees:
            return "No employees to analyze."
        df = pd.DataFrame([emp.display() for emp in self.employees.values()])
        return {
            "Average Salary": np.mean(df["salary"]),
            "Oldest Employee": df.loc[df["age"].idxmax()]["name"],
            "Youngest Employee": df.loc[df["age"].idxmin()]["name"],
            "DataFrame": df.to_dict()
        }
    
    def menu(self):
        while True:
            print("\nEmployee Management System")
            print("1. Add Employee")
            print("2. View Employee")
            print("3. Update Employee")
            print("4. Delete Employee")
            print("5. Show Analytics")
            print("6. Exit")
            choice = input("Enter your choice: ")
            
            if choice == "1":
                emp_id = input("Enter Employee ID: ")
                name = input("Enter Name: ")
                age = int(input("Enter Age: "))
                department = input("Enter Department: ")
                role = input("Enter Role: ")
                salary = float(input("Enter Salary: "))
                print(self.add_employee(emp_id, name, age, department, role, salary))
            elif choice == "2":
                emp_id = input("Enter Employee ID: ")
                print(self.view_employee(emp_id))
            elif choice == "3":
                emp_id = input("Enter Employee ID to update: ")
                name = input("Enter new Name (or press Enter to skip): ") or None
                age = input("Enter new Age (or press Enter to skip): ")
                age = int(age) if age else None
                department = input("Enter new Department (or press Enter to skip): ") or None
                role = input("Enter new Role (or press Enter to skip): ") or None
                salary = input("Enter new Salary (or press Enter to skip): ")
                salary = float(salary) if salary else None
                print(self.update_employee(emp_id, name=name, age=age, department=department, role=role, salary=salary))
            elif choice == "4":
                emp_id = input("Enter Employee ID to delete: ")
                print(self.delete_employee(emp_id))
            elif choice == "5":
                print(self.analytics())
            elif choice == "6":
                print("Exiting Employee Management System.")
                break
            else:
                print("Invalid choice. Please try again.")

if __name__ == "__main__":
    system = EmployeeManagementSystem()
    system.menu()
