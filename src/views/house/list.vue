<template>
  <div class="list-container">
    <el-divider>展示所有已添加好的房屋信息，可操作查询</el-divider>
    <vab-query-form>
      <el-form
        ref="form"
        :model="queryForm"
        :inline="true"
        @submit.native.prevent
      >
        <!-- <el-form-item>
          <el-input v-model="queryBean.building" placeholder="楼栋号" />
        </el-form-item> -->
        <el-form-item>
          <el-input v-model="queryBean.estateName" placeholder="房源名称" />
        </el-form-item>
        <el-form-item>
          <el-button
            icon="el-icon-search"
            type="primary"
            native-type="submit"
            @click="handleQuery"
          >
            查询
          </el-button>
        </el-form-item>
      </el-form>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
      @selection-change="setSelectRows"
    >
      <el-table-column
        show-overflow-tooltip
        prop="estateId"
        label="房源ID"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="projectName"
        label="项目名称"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="estateName"
        label="地产名称"
        width="100"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="房屋类型"
        prop="estateType"
        width="120"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="楼栋"
        prop="building"
        width="80"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="单元"
        prop="unit"
        width="80"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="房间号"
        prop="num"
        width="80"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="address"
        label="地址"
      ></el-table-column>
    </el-table>
    <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination>
  </div>
</template>
<script>
  import { fetchHouseList } from '@/api/house'
  import store from '@/store'
  export default {
    name: 'HouseList',
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'gray',
          deleted: 'danger',
        }
        return statusMap[status]
      },
    },
    data() {
      return {
        imgShow: true,
        list: [],
        listLoading: true,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        selectRows: '',
        elementLoadingText: '正在加载...',
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
        queryBean: { estateName: '' },
        show: true,
        house: {},
      }

      // "address": "string",
      //   "building": 0,
      //   "estateId": "string",
      //   "estateName": "string",
      //   "estateType": "string",
      //   "num": 0,
      //   "projectName": "string",
      //   "unit": 0
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
      this.getBean()
    },
    mounted() {},
    methods: {
      getBean() {
        let userId = store.getters['user/userId']
        let phone = store.getters['user/phone']
        let headerUrl = store.getters['user/headerUrl']
        let userName = store.getters['user/username']
        this.queryBean.userId = userId
        this.queryBean.phone = phone
        this.queryBean.headerUrl = headerUrl
        this.queryBean.userName = userName
      },
      setSelectRows(val) {
        this.selectRows = val
      },
      // handleAdd() {
      //   this.$refs['edit'].showEdit()
      // },
      // handleEdit(row) {
      //   this.$refs['edit'].showEdit(row)
      // },
      handleDelete(row) {
        if (row.id) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage(msg, 'success')
            this.fetchData()
          })
        } else {
          if (this.selectRows.length > 0) {
            const ids = this.selectRows.map((item) => item.id).join()
            this.$baseConfirm('你确定要删除选中项吗', null, async () => {
              const { msg } = await doDelete({ ids: ids })
              this.$baseMessage(msg, 'success')
              this.fetchData()
            })
          } else {
            this.$baseMessage('未选中任何行', 'error')
            return false
          }
        }
      },
      handleSizeChange(val) {
        this.queryForm.pageSize = val
        this.fetchData()
      },
      handleCurrentChange(val) {
        this.queryForm.pageNum = val
        this.fetchData()
      },
      handleQuery() {
        if (this.queryBean.estateName == '') {
          this.queryForm.queryBean = {}
        } else {
          this.queryForm.queryBean = this.queryBean
        }
        this.queryForm.pageNum = 1
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        console.log(this.queryForm)
        const { data } = await fetchHouseList(this.queryForm)
        const { body, totalSize } = data
        console.log(body.data)
        this.list = body.data
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        // data.forEach((item, index) => {})
        this.total = totalSize
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
