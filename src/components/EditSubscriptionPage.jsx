import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSubscriptionById, updateSubscription } from "../services/api";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

const EditSubscriptionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getSubscriptionById(id);
    setSubscription(res.data);
  };

  if (!subscription) return <p className="text-center mt-10">Loading...</p>;

  const SubscriptionSchema = Yup.object().shape({
    user_email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    plan_name: Yup.string()
      .min(3, "Plan name must be at least 3 characters")
      .required("Plan name is required"),

    monthly_cost: Yup.number()
      .typeError("Monthly cost must be a number")
      .positive("Monthly cost must be greater than 0")
      .required("Monthly cost is required"),

    start_date: Yup.date().required("Start date is required"),

    end_date: Yup.date()
      .required("End date is required")
      .min(Yup.ref("start_date"), "End date cannot be earlier than start date"),

    status: Yup.string()
      .oneOf(["Active", "Expired", "Cancelled"], "Invalid status")
      .required("Status is required"),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">
          Edit Subscription
        </h2>
        <div className="bg-white shadow-md rounded-xl p-6">

          <Formik
            initialValues={{
              user_email: subscription.user_email,
              plan_name: subscription.plan_name,
              start_date: subscription.start_date.slice(0, 10),
              end_date: subscription.end_date.slice(0, 10),
              monthly_cost: subscription.monthly_cost,
              status: subscription.status,
            }}
            validationSchema={SubscriptionSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await updateSubscription(id, values);
                toast.success("Subscription updated successfully");
                navigate("/subscriptions");
              } catch (err) {
                console.error(err);
                toast.error("Update failed");
              } finally {
                setSubmitting(false);
              }
            }}
          >

            <Form className="space-y-4">

              <div>
                <label className="block font-medium mb-1">Email</label>
                <Field
                  name="user_email"
                  className="border rounded-md p-2 w-full"
                />
                <ErrorMessage
                  name="user_email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Plan Name</label>
                <Field
                  name="plan_name"
                  className="border rounded-md p-2 w-full"
                />
                <ErrorMessage
                  name="plan_name"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Monthly Cost</label>
                <Field
                  name="monthly_cost"
                  type="number"
                  className="border rounded-md p-2 w-full"
                />
                <ErrorMessage
                  name="monthly_cost"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Start Date</label>
                <Field
                  name="start_date"
                  type="date"
                  className="border rounded-md p-2 w-full"
                />
                <ErrorMessage
                  name="start_date"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">End Date</label>
                <Field
                  name="end_date"
                  type="date"
                  className="border rounded-md p-2 w-full"
                />
                <ErrorMessage
                  name="end_date"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Status</label>
                <Field
                  as="select"
                  name="status"
                  className="border rounded-md p-2 w-full"
                >
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                  <option value="Cancelled">Cancelled</option>
                </Field>
                <ErrorMessage
                  name="status"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/subscriptions")}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                >
                  Save
                </button>
              </div>

            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default EditSubscriptionPage;
