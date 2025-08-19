import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import { useNavigate } from "react-router-dom";
import Text2 from "../../components/text/Text2";
import { useAccount } from "wagmi";
import { useEffect, useState } from "react";

interface Order {
  offerId: number;
  offerToken: string;
  buyerToken: string;
  rateOfReturn: number;
  offerYield: number;
  difference: number;
  officialPriceUSD: number;
  askedPriceUSD: number;
}

export const DashboardOrders = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<Array<Order> | null>(null);
  const { address } = useAccount();
  const navigate = useNavigate();

  const handleDetail = () => {
    navigate("/sell");
  };

  useEffect(() => {
    if (address) {
      setIsLoading(true);
      fetch(`http://localhost:5025/api/orders/${address}`)
        .then((res) => {
          res.json().then((data) => {
            // I would use zod for verifying type
            setData(data as Order[]);
          });
        })
        .catch((e) => {
          console.log(e);
          // I would display error to user
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [address]);

  if (isLoading) return "Loading...";
  if (!data) return "No data found.";

  return (
    <Table
      aria-label="simple table"
      sx={{
        borderCollapse: "unset",
        whiteSpace: "nowrap",
        borderRadius: "8px",
        border: "2px solid #00dbe3",
      }}
    >
      <TableHead sx={{ background: "#f3f3f3" }}>
        <TableRow
          sx={{
            "& th": {
              padding: "0px 5px",
              borderRight: "2px solid #00dbe3",
            },
            "& th:first-child": {
              borderTopLeftRadius: "8px",
            },
            "& th:last-child": {
              borderRight: "0px",
              borderTopRightRadius: "8px",
            },
          }}
        >
          <TableCell align="center">
            <Text2>Offer ID</Text2>
          </TableCell>
          <TableCell>
            <Text2>Offer Token</Text2>
          </TableCell>
          <TableCell>
            <Text2>Buyer token</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>Rate of Return</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>offer Yield</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>% Difference</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>Official price</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>Asked Price</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>% Difference</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>Stock</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>Cart</Text2>
          </TableCell>
          <TableCell align="center">
            <Text2>View</Text2>
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((item, index) => (
          <TableRow
            key={index}
            hover
            sx={{
              cursor: "pointer",
              "& td": {
                padding: "0px 5px",
                borderRight: "2px solid #00dbe3",
              },
              "& td:last-child": { borderRight: "0px" },
            }}
          >
            <TableCell align="center">
              <Text2>{item.offerId}</Text2>
            </TableCell>
            <TableCell>
              <Text2>{item.buyerToken}</Text2>
            </TableCell>
            <TableCell>
              <Text2>{item.offerToken}</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>{item.rateOfReturn * 100}%</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>{item.offerYield * 100}%</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>{item.difference * 100}%</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>${item.askedPriceUSD}</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>${item.officialPriceUSD}</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>{item.difference * 100}%</Text2>
            </TableCell>
            <TableCell align="center">
              <Text2>{index * 5 + 10}</Text2>
            </TableCell>
            <TableCell align="center">
              <IconButton
                aria-label="delete"
                onClick={(event: any) => {
                  event.stopPropagation();
                }}
              >
                <ShoppingCartOutlinedIcon
                  sx={{ fontSize: "24px", color: "#00dbe3" }}
                />
              </IconButton>
            </TableCell>
            <TableCell align="center">
              <IconButton
                aria-label="delete"
                onClick={(event: any) => {
                  event.stopPropagation();
                  handleDetail();
                }}
              >
                <RemoveRedEyeOutlinedIcon
                  sx={{ fontSize: "24px", color: "#00dbe3" }}
                />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
