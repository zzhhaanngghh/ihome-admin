<template>
  <div class="list-container">
    <!-- <el-divider>展示所有用户信息，可根据手机号操作查询</el-divider> -->
    <vab-query-form>
      <el-form
        ref="form"
        :model="queryForm.queryBean"
        :inline="true"
        @submit.native.prevent
      >
        <el-form-item>
          <el-input
            v-model.trim="queryForm.queryBean.userId"
            placeholder="用户ID"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model.trim="queryForm.queryBean.userName"
            placeholder="用户名"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-select
            v-model="queryForm.queryBean.roleId"
            placeholder="用户类型"
          >
            <el-option label="游客" value="1"></el-option>
            <el-option label="业主" value="2"></el-option>
            <el-option label="驻场人员" value="4"></el-option>
            <el-option label="开发商" value="3"></el-option>
            <el-option label="管理员" value="5"></el-option>
          </el-select>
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
        prop="userName"
        label="用户名称"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="手机号码"
        prop="phone"
        width="120"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="用户ID"
        prop="userId"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="用户类型"
        prop="roleId"
        :formatter="formatterType"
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
    <!-- <table-edit ref="edit">修改表单 </table-edit> -->
  </div>
</template>
<script>
  import { getUserList } from '@/api/user'
  import store from '@/store'
  export default {
    name: 'List',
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
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
      // this.getBean()
    },
    mounted() {},
    methods: {
      formatterType(row) {
        let type = row.roleId
        console.log(
          '%c [ row.roleId ]-138',
          'font-size:13px; background:pink; color:#bf2c9f;',
          row.roleId
        )
        switch (type) {
          case '1':
            return '游客'
          case '2':
            return '业主'
          case '3':
            return '开发商'
          case '4':
            return '驻场人员'
          case '5':
            return '管理员'
        }
      },
      //获取管理员的状态
      getBean() {
        // let userId = store.getters['user/userId']
        // let phone = store.getters['user/phone']
        // let headerUrl = store.getters['user/headerUrl']
        let userName = store.getters['user/username']
        // this.queryBean.userId = userId
        // this.queryBean.phone = phone
        // this.queryBean.headerUrl = headerUrl
        this.queryBean.userName = userName
        // this.queryBean.roleId = '1'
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
        this.queryForm.pageNum = 1
        console.log(this.queryForm)
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        // console.log(this.queryForm)
        const { data } = await getUserList(this.queryForm)
        const { body } = data
        console.log(body.data)
        this.list = body.data
        // data.forEach((item, index) => {})
        this.total = body.totalSize
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
